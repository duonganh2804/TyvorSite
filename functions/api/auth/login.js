import { json, errorJson, readJsonBody, cleanStr } from '../../_lib/http.js';
import { ensureAdminSeeded, verifyPassword, signJwt, buildSessionCookie } from '../../_lib/auth.js';

export async function onRequestPost({ request, env }) {
    const body = await readJsonBody(request);
    if (!body) return errorJson('Invalid JSON payload', 400);

    const email = cleanStr(body.email, 160).toLowerCase();
    const password = String(body.password ?? '');
    if (!email || !password) return errorJson('Email and password are required.', 400);

    await ensureAdminSeeded(env);

    const user = await env.DB.prepare(
        'SELECT id, email, password_hash, full_name, company, phone, role, status FROM users WHERE email = ?'
    ).bind(email).first();

    if (!user || !(await verifyPassword(password, user.password_hash))) {
        return errorJson('Invalid email or password.', 401);
    }
    if (user.status === 'disabled') {
        return errorJson('This account has been disabled.', 403);
    }

    const token = await signJwt({ uid: user.id, role: user.role }, env.JWT_SECRET);

    return json(
        {
            ok: true,
            user: {
                id: user.id,
                email: user.email,
                full_name: user.full_name,
                company: user.company,
                phone: user.phone,
                role: user.role
            }
        },
        200,
        { 'Set-Cookie': buildSessionCookie(token, request) }
    );
}
