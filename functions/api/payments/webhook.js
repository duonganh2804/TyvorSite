// Payment Webhook Receiver (Ready for SePay / Casso / PayOS bank-transfer auto-confirmation)
import { json, errorJson, readJsonBody, cleanStr } from '../../_lib/http.js';

export async function onRequestPost({ request, env }) {
    const expectedSecret = (env.PAYMENT_WEBHOOK_SECRET || '').trim();
    if (!expectedSecret) {
        return errorJson('Payment webhook is not configured.', 503);
    }

    const authHeader = (request.headers.get('authorization') || '').trim();
    const customKey = (request.headers.get('x-webhook-secret') || '').trim();
    const validAuth =
        customKey === expectedSecret ||
        authHeader === `Apikey ${expectedSecret}` ||
        authHeader === `Bearer ${expectedSecret}`;

    if (!validAuth) {
        return errorJson('Unauthorized webhook request.', 401);
    }

    const body = await readJsonBody(request);
    if (!body) return errorJson('Invalid JSON payload.', 400);

    // Normalize common VietQR webhook fields (SePay / Casso / PayOS)
    const provider = cleanStr(body.provider || 'vietqr_bank', 30);
    const providerTxnId = cleanStr(body.referenceCode || body.id || body.transaction_id, 120);
    const content = cleanStr(body.content || body.description || body.transfer_content, 300).toUpperCase();
    const transferAmount = Number(body.transferAmount ?? body.amount ?? 0);

    if (!content || transferAmount <= 0) {
        return errorJson('Missing transfer content or amount.', 400);
    }

    // Match order code inside bank transfer description (e.g. TVO2026XXXXXX)
    const match = content.match(/TVO20\d{2}[A-Z0-9]{6}/);
    if (!match) {
        return json({ ok: true, matched: false, reason: 'No TYVOR order reference found in content.' });
    }
    const transferRef = match[0];

    // Idempotency: skip if this provider transaction was already recorded
    if (providerTxnId) {
        const dup = await env.DB.prepare(
            'SELECT id FROM payments WHERE provider = ? AND provider_txn_id = ?'
        ).bind(provider, providerTxnId).first();
        if (dup) {
            return json({ ok: true, matched: true, duplicate: true });
        }
    }

    const payment = await env.DB.prepare(
        'SELECT id, order_id, amount, status FROM payments WHERE transfer_content = ? ORDER BY id DESC LIMIT 1'
    ).bind(transferRef).first();

    if (!payment) {
        return json({ ok: true, matched: false, reason: 'Payment record not found.' });
    }
    if (payment.status === 'succeeded') {
        return json({ ok: true, matched: true, already_paid: true });
    }
    if (transferAmount < payment.amount) {
        return json({ ok: true, matched: true, underpaid: true, expected: payment.amount, received: transferAmount });
    }

    const nowSql = new Date().toISOString().replace('T', ' ').slice(0, 19);
    await env.DB.prepare(
        `UPDATE payments
         SET status = 'succeeded', provider_txn_id = ?, raw_payload_json = ?, paid_at = ?, updated_at = datetime('now')
         WHERE id = ?`
    ).bind(providerTxnId || null, JSON.stringify(body).slice(0, 4000), nowSql, payment.id).run();

    await env.DB.prepare(
        `UPDATE orders
         SET payment_status = 'paid', order_status = 'confirmed', paid_at = ?, updated_at = datetime('now')
         WHERE id = ?`
    ).bind(nowSql, payment.order_id).run();

    return json({ ok: true, matched: true, paid: true, order_id: payment.order_id });
}
