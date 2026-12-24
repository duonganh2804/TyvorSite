import { json } from '../../_lib/http.js';
import { getAuthUser } from '../../_lib/auth.js';

export async function onRequestGet({ request, env }) {
    const user = await getAuthUser(request, env);
    if (!user) return json({ ok: true, authenticated: false, user: null, quotes: [] });

    const rows = await env.DB.prepare(
        `SELECT id, quote_code, items_json, notes, status, created_at
         FROM quotes
         WHERE user_id = ? OR LOWER(email) = LOWER(?)
         ORDER BY id DESC LIMIT 50`
    ).bind(user.id, user.email).all();

    return json({
        ok: true,
        authenticated: true,
        user,
        quotes: rows.results || []
    });
}
