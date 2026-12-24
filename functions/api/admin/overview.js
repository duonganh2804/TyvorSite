import { json, errorJson } from '../../_lib/http.js';
import { getAuthUser } from '../../_lib/auth.js';

export async function onRequestGet({ request, env }) {
    const user = await getAuthUser(request, env);
    if (!user) return errorJson('Authentication required.', 401);
    if (user.role !== 'admin') return errorJson('Admin access required.', 403);

    const [quotesRes, contactsRes, usersRes, fwRes] = await Promise.all([
        env.DB.prepare('SELECT * FROM quotes ORDER BY id DESC LIMIT 100').all(),
        env.DB.prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT 100').all(),
        env.DB.prepare('SELECT id, email, full_name, company, phone, role, status, created_at FROM users ORDER BY id DESC LIMIT 100').all(),
        env.DB.prepare('SELECT model, version, source, event, COUNT(*) AS total, MAX(created_at) AS last_at FROM firmware_logs GROUP BY model, version, source, event ORDER BY last_at DESC LIMIT 50').all()
    ]);

    const quotes = quotesRes.results || [];
    const contacts = contactsRes.results || [];
    const users = usersRes.results || [];
    const firmware = fwRes.results || [];

    return json({
        ok: true,
        admin: user,
        stats: {
            total_quotes: quotes.length,
            new_quotes: quotes.filter(q => q.status === 'new').length,
            total_contacts: contacts.length,
            new_contacts: contacts.filter(c => c.status === 'new').length,
            total_partners: users.filter(u => u.role === 'partner').length,
            total_flashes: firmware.reduce((s, r) => s + (r.total || 0), 0)
        },
        quotes,
        contacts,
        users,
        firmware
    });
}
