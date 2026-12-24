import { json, errorJson } from '../_lib/http.js';

export async function onRequestGet({ env }) {
    try {
        const quotes = await env.DB.prepare('SELECT COUNT(*) AS c FROM quotes').first();
        const contacts = await env.DB.prepare('SELECT COUNT(*) AS c FROM contacts').first();
        const users = await env.DB.prepare('SELECT COUNT(*) AS c FROM users').first();
        return json({
            ok: true,
            service: 'TYVOR Cloudflare Pages + D1 Backend',
            db: 'connected',
            counts: {
                quotes: quotes?.c ?? 0,
                contacts: contacts?.c ?? 0,
                users: users?.c ?? 0
            },
            resend_configured: Boolean((env.RESEND_API_KEY || '').trim())
        });
    } catch (err) {
        return errorJson('Database unavailable: ' + err.message, 500);
    }
}
