// Orders & Checkout Foundation API (Cloudflare D1)
import { json, errorJson, readJsonBody, cleanStr, isValidEmail } from '../_lib/http.js';
import { getAuthUser } from '../_lib/auth.js';

function randomSuffix(len) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const arr = crypto.getRandomValues(new Uint8Array(len));
    return Array.from(arr, b => chars[b % chars.length]).join('');
}

function buildVietQrUrl(env, amountVnd, transferContent) {
    const bankId = (env.VIETQR_BANK_ID || '').trim();
    const accNo = (env.VIETQR_ACCOUNT_NO || '').trim();
    const accName = (env.VIETQR_ACCOUNT_NAME || '').trim();
    if (!bankId || !accNo) return '';
    const qs = new URLSearchParams();
    if (amountVnd > 0) qs.set('amount', String(Math.round(amountVnd)));
    if (transferContent) qs.set('addInfo', transferContent);
    if (accName) qs.set('accountName', accName);
    return `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accNo)}-compact2.png?${qs.toString()}`;
}

export async function onRequestGet({ request, env }) {
    const user = await getAuthUser(request, env);
    if (!user) return errorJson('Authentication required.', 401);

    const url = new URL(request.url);
    const includeMethods = url.searchParams.get('methods') === '1';

    const ordersRes = user.role === 'admin'
        ? await env.DB.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 100').all()
        : await env.DB.prepare(
            'SELECT * FROM orders WHERE user_id = ? OR LOWER(email) = LOWER(?) ORDER BY id DESC LIMIT 50'
        ).bind(user.id, user.email).all();

    const orders = ordersRes.results || [];
    if (orders.length > 0) {
        const ids = orders.map(o => o.id);
        const placeholders = ids.map(() => '?').join(',');
        const itemsRes = await env.DB.prepare(
            `SELECT * FROM order_items WHERE order_id IN (${placeholders}) ORDER BY id ASC`
        ).bind(...ids).all();
        const payRes = await env.DB.prepare(
            `SELECT id, payment_code, order_id, provider, transfer_content, amount, currency, status, checkout_url, qr_code_url, paid_at, created_at
             FROM payments WHERE order_id IN (${placeholders}) ORDER BY id DESC`
        ).bind(...ids).all();

        const itemsByOrder = new Map();
        for (const it of (itemsRes.results || [])) {
            if (!itemsByOrder.has(it.order_id)) itemsByOrder.set(it.order_id, []);
            itemsByOrder.get(it.order_id).push(it);
        }
        const payByOrder = new Map();
        for (const p of (payRes.results || [])) {
            if (!payByOrder.has(p.order_id)) payByOrder.set(p.order_id, p);
        }
        for (const o of orders) {
            o.items = itemsByOrder.get(o.id) || [];
            o.payment = payByOrder.get(o.id) || null;
        }
    }

    const out = { ok: true, orders };
    if (includeMethods) {
        const mRes = await env.DB.prepare(
            'SELECT code, name_en, name_vi, description_en, description_vi, currencies, is_enabled, sort_order FROM payment_methods ORDER BY sort_order ASC'
        ).all();
        out.payment_methods = mRes.results || [];
    }
    return json(out);
}

export async function onRequestPost({ request, env }) {
    const authUser = await getAuthUser(request, env).catch(() => null);
    if (!authUser) {
        return json(
            {
                ok: false,
                code: 'AUTH_REQUIRED',
                error: 'Please sign in or create an account to place an order.'
            },
            401
        );
    }

    const body = await readJsonBody(request);
    if (!body) return errorJson('Invalid JSON payload', 400);

    const customerName = cleanStr(body.customer_name || body.name || authUser.full_name, 120);
    const email = cleanStr(body.email || authUser.email, 160).toLowerCase();
    const phone = cleanStr(body.phone || authUser.phone, 40);
    const company = cleanStr(body.company || authUser.company, 160);
    const shippingAddress = cleanStr(body.shipping_address, 300);
    const shippingCity = cleanStr(body.shipping_city, 100);
    const shippingCountry = cleanStr(body.shipping_country || 'VN', 10).toUpperCase();
    const currency = body.currency === 'USD' ? 'USD' : 'VND';
    const paymentMethod = cleanStr(body.payment_method || 'vietqr_bank', 30);
    const notes = cleanStr(body.notes, 1000);

    const needVat = body.need_vat_invoice ? 1 : 0;
    const vatCompany = cleanStr(body.vat_company_name, 180);
    const vatTaxCode = cleanStr(body.vat_tax_code, 40);
    const vatAddress = cleanStr(body.vat_address, 300);

    if (!customerName) return errorJson('Customer name is required.', 400);
    if (!isValidEmail(email)) return errorJson('Valid email is required.', 400);
    if (!Array.isArray(body.items) || body.items.length === 0) {
        return errorJson('At least one product item is required.', 400);
    }

    // Verify requested payment method exists and is enabled
    const pm = await env.DB.prepare(
        'SELECT code, is_enabled FROM payment_methods WHERE code = ?'
    ).bind(paymentMethod).first();
    if (!pm || !pm.is_enabled) {
        return errorJson('Selected payment method is not enabled.', 400);
    }

    // Resolve authoritative prices from D1 products table (never trust client prices)
    const resolvedItems = [];
    let subtotal = 0;

    for (const raw of body.items.slice(0, 20)) {
        const skuOrSlug = cleanStr(raw.sku || raw.id || raw.slug, 64);
        const qty = Math.max(1, Math.min(999, parseInt(raw.qty || raw.quantity || 1, 10) || 1));
        const variantLabel = cleanStr(raw.variant_label || raw.variant, 120);

        const prod = await env.DB.prepare(
            'SELECT id, slug, sku, name_en, name_vi, price_vnd, price_usd_cents, sale_mode, is_active FROM products WHERE (sku = ? OR slug = ?) AND is_active = 1'
        ).bind(skuOrSlug, skuOrSlug).first();

        if (!prod) return errorJson(`Product not found: ${skuOrSlug}`, 404);
        if (prod.sale_mode === 'disabled') return errorJson(`Product unavailable: ${prod.sku}`, 400);

        const unitPrice = currency === 'USD' ? prod.price_usd_cents : prod.price_vnd;
        if (unitPrice <= 0) {
            return errorJson(`Product ${prod.sku} does not have a public ${currency} price yet. Please submit a Quote Request.`, 400);
        }
        const lineTotal = unitPrice * qty;
        subtotal += lineTotal;
        resolvedItems.push({
            product_id: prod.id,
            sku: prod.sku,
            product_name: prod.name_en,
            variant_label: variantLabel,
            unit_price: unitPrice,
            quantity: qty,
            line_total: lineTotal
        });
    }

    const shippingFee = 0;
    const discountAmount = 0;
    const vatAmount = 0;
    const totalAmount = subtotal + shippingFee + vatAmount - discountAmount;

    const year = new Date().getUTCFullYear();
    const orderCode = `TVO-${year}-${randomSuffix(6)}`;
    const transferContent = orderCode.replace(/[^A-Z0-9]/g, '');

    const orderRes = await env.DB.prepare(
        `INSERT INTO orders (
            order_code, user_id, customer_name, email, phone, company,
            shipping_address, shipping_city, shipping_country,
            need_vat_invoice, vat_company_name, vat_tax_code, vat_address,
            currency, subtotal_amount, shipping_fee, discount_amount, vat_amount, total_amount,
            payment_method, payment_status, order_status, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'pending', ?)`
    ).bind(
        orderCode, authUser ? authUser.id : null, customerName, email, phone, company,
        shippingAddress, shippingCity, shippingCountry,
        needVat, vatCompany, vatTaxCode, vatAddress,
        currency, subtotal, shippingFee, discountAmount, vatAmount, totalAmount,
        paymentMethod, notes
    ).run();

    const orderId = orderRes.meta?.last_row_id;

    for (const it of resolvedItems) {
        await env.DB.prepare(
            `INSERT INTO order_items (order_id, product_id, sku, product_name, variant_label, unit_price, quantity, line_total)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(orderId, it.product_id, it.sku, it.product_name, it.variant_label, it.unit_price, it.quantity, it.line_total).run();
    }

    const paymentCode = `PAY-${year}-${randomSuffix(6)}`;
    const qrCodeUrl = paymentMethod === 'vietqr_bank' && currency === 'VND'
        ? buildVietQrUrl(env, totalAmount, transferContent)
        : '';

    await env.DB.prepare(
        `INSERT INTO payments (payment_code, order_id, provider, transfer_content, amount, currency, status, qr_code_url)
         VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`
    ).bind(paymentCode, orderId, paymentMethod, transferContent, totalAmount, currency, qrCodeUrl).run();

    return json(
        {
            ok: true,
            order: {
                id: orderId,
                order_code: orderCode,
                currency,
                total_amount: totalAmount,
                payment_method: paymentMethod,
                payment_status: 'pending',
                order_status: 'pending',
                items: resolvedItems
            },
            payment: {
                payment_code: paymentCode,
                provider: paymentMethod,
                transfer_content: transferContent,
                amount: totalAmount,
                currency,
                qr_code_url: qrCodeUrl
            }
        },
        201
    );
}
