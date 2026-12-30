import { json, errorJson, readJsonBody, cleanStr, isValidEmail } from '../_lib/http.js';
import { getAuthUser } from '../_lib/auth.js';
import { sendEmail, escHtml } from '../_lib/email.js';

export async function onRequestPost({ request, env }) {
    const user = await getAuthUser(request, env).catch(() => null);
    if (!user) {
        return json(
            {
                ok: false,
                code: 'AUTH_REQUIRED',
                error: 'Please sign in or create an account to submit a quote request.'
            },
            401
        );
    }

    const body = await readJsonBody(request);
    if (!body) return errorJson('Invalid JSON payload', 400);

    const quoteType = body.quote_type === 'project' ? 'project' : 'product';
    const customerName = cleanStr(body.name || body.customer_name || user.full_name, 120);
    const company = cleanStr(body.company || user.company, 160);
    const email = cleanStr(body.email || user.email, 160).toLowerCase();
    const phone = cleanStr(body.phone || user.phone, 40);
    const customerType = cleanStr(body.customer_type, 80);
    const projectScope = cleanStr(body.project_scope, 160);
    const quantityTier = cleanStr(body.quantity_tier, 80);
    const timeline = cleanStr(body.timeline, 80);
    const budgetRange = cleanStr(body.budget_range, 80);
    const notes = cleanStr(body.notes || body.message, 3000);
    const items = Array.isArray(body.items) ? body.items.slice(0, 30) : [];

    if (!customerName) return errorJson('Please enter your full name.', 400);
    if (!isValidEmail(email)) return errorJson('Please enter a valid email address.', 400);
    if (quoteType === 'product' && items.length === 0 && !notes) {
        return errorJson('Please select at least one product or add requirements.', 400);
    }
    if (quoteType === 'project' && !notes) {
        return errorJson('Please describe your project requirements.', 400);
    }

    // Generate structured quote code: TVR-2026-0001XX (product) or TVR-PRJ-2026-0001XX (project)
    const year = new Date().getFullYear();
    const seqRow = await env.DB.prepare('SELECT COUNT(*) AS c FROM quotes').first();
    const nextNum = String((seqRow?.c ?? 0) + 1).padStart(4, '0');
    const rand = Math.random().toString(36).slice(2, 4).toUpperCase();
    const prefix = quoteType === 'project' ? 'TVR-PRJ' : 'TVR';
    const quoteCode = `${prefix}-${year}-${nextNum}${rand}`;

    const res = await env.DB.prepare(
        `INSERT INTO quotes (
            quote_code, user_id, quote_type, customer_name, company, email, phone,
            customer_type, project_scope, quantity_tier, timeline, budget_range,
            items_json, notes, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`
    ).bind(
        quoteCode,
        user ? user.id : null,
        quoteType,
        customerName,
        company,
        email,
        phone,
        customerType,
        projectScope,
        quantityTier,
        timeline,
        budgetRange,
        JSON.stringify(items),
        notes
    ).run();

    const notifyTo = (env.NOTIFY_EMAIL || 'contact@saolatek.vn').trim();
    const itemsHtml = items.length
        ? '<ul>' + items.map(i => `<li><strong>${escHtml(i.sku || i.id || 'Item')}</strong> — ${escHtml(i.name || '')} &times; <strong>${escHtml(i.qty || 1)}</strong></li>`).join('') + '</ul>'
        : '<p><em>No line items attached</em></p>';

    const projectMetaHtml = quoteType === 'project'
        ? `<p><strong>Project Scope:</strong> ${escHtml(projectScope || 'N/A')}<br/>
           <strong>Quantity Tier:</strong> ${escHtml(quantityTier || 'N/A')}<br/>
           <strong>Target Timeline:</strong> ${escHtml(timeline || 'N/A')}<br/>
           <strong>Estimated Budget:</strong> ${escHtml(budgetRange || 'N/A')}</p>`
        : `<p><strong>Customer Type:</strong> ${escHtml(customerType || 'N/A')}</p>`;

    const emailResult = await sendEmail(env, {
        to: notifyTo,
        replyTo: email,
        subject: `[TYVOR ${quoteType === 'project' ? 'Project Quote' : 'Product Quote'} ${quoteCode}] ${customerName}${company ? ' — ' + company : ''}`,
        html: `
            <h2>New ${quoteType === 'project' ? 'Project / ODM-OEM' : 'Product'} Quote Request (${escHtml(quoteCode)})</h2>
            <p><strong>Full Name:</strong> ${escHtml(customerName)}<br/>
            <strong>Organization / Company:</strong> ${escHtml(company || 'N/A')}<br/>
            <strong>Email:</strong> ${escHtml(email)}<br/>
            <strong>Phone:</strong> ${escHtml(phone || 'N/A')}</p>
            ${projectMetaHtml}
            ${items.length ? '<h3>Selected Products</h3>' + itemsHtml : ''}
            <h3>Technical Notes &amp; Requirements</h3>
            <p>${escHtml(notes || 'None').replace(/\n/g, '<br/>')}</p>
        `
    });

    return json({
        ok: true,
        id: res.meta?.last_row_id,
        quote_code: quoteCode,
        quote_type: quoteType,
        email_status: emailResult.mode
    }, 201);
}
