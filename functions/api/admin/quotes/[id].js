import { json, errorJson, readJsonBody } from '../../../_lib/http.js';
import { getAuthUser } from '../../../_lib/auth.js';

const ALLOWED = ['new', 'contacted', 'quoted', 'closed'];

export async function onRequestPatch({ request, env, params }) {
    const user = await getAuthUser(request, env);
    if (!user || user.role !== 'admin') return errorJson('Admin access required.', 403);

    const id = parseInt(params.id, 10);
    if (!id) return errorJson('Invalid quote ID.', 400);

    const body = await readJsonBody(request);
    const status = body && String(body.status || '').trim();
    if (!ALLOWED.includes(status)) return errorJson('Invalid status value.', 400);

    await env.DB.prepare("UPDATE quotes SET status = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(status, id).run();

    return json({ ok: true, id, status });
}

export async function onRequestDelete({ request, env, params }) {
    const user = await getAuthUser(request, env);
    if (!user || user.role !== 'admin') return errorJson('Admin access required.', 403);

    const id = parseInt(params.id, 10);
    if (!id) return errorJson('Invalid quote ID.', 400);

    await env.DB.prepare('DELETE FROM quotes WHERE id = ?').bind(id).run();
    return json({ ok: true, deleted: id });
}
