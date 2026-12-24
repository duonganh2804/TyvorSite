import { json, errorJson, readJsonBody, cleanStr, isValidEmail } from '../../_lib/http.js';
import { hashPassword, signJwt, buildSessionCookie } from '../../_lib/auth.js';

export async function onRequestPost({ request, env }) {
    const body = await readJsonBody(request);
    if (!body) return errorJson('Invalid JSON payload', 400);

    const email = cleanStr(body.email, 160).toLowerCase();
    const password = String(body.password ?? '');
    const fullName = cleanStr(body.full_name || body.name, 120);
    const company = cleanStr(body.company, 160);
    const phone = cleanStr(body.phone, 40);

    if (!isValidEmail(email)) return errorJson('Invalid email address.', 400);
    if (password.length < 6) return errorJson('Password must be at least 6 characters.', 400);
    if (!fullName) return errorJson('Please enter your full name.', 400);

    const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
    if (existing) return errorJson('An account with this email already exists.', 409);

    const passHash = await hashPassword(password);
    const res = await env.DB.prepare(
        `INSERT INTO users (email, password_hash, full_name, company, phone, role, status)
         VALUES (?, ?, ?, ?, ?, 'partner', 'active')`
    ).bind(email, passHash, fullName, company, phone).run();

    const uid = res.meta?.last_row_id;
    const token = await signJwt({ uid, role: 'partner' }, env.JWT_SECRET);

    return json(
        {
            ok: true,
            user: { id: uid, email, full_name: fullName, company, phone, role: 'partner' }
        },
        201,
        { 'Set-Cookie': buildSessionCookie(token, request) }
    );
}
