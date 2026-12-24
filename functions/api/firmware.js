import { json, errorJson, readJsonBody, cleanStr } from '../_lib/http.js';

const REPOS = {
    v1: {
        owner: 'QuyetThang-2605',
        repo: 'Fimware-TX-TYVOR-V1',
        branch: 'feat/saolalink-v1-pcb',
        dir: 'releases'
    },
    pro: {
        owner: 'QuyetThang-2605',
        repo: 'TX-TYVOR-PRO',
        branch: 'main',
        dir: 'releases'
    }
};

export async function onRequestGet({ request }) {
    const url = new URL(request.url);
    const model = url.searchParams.get('model') === 'pro' ? 'pro' : 'v1';
    const force = url.searchParams.get('refresh') === '1';
    const cfg = REPOS[model];

    const cache = caches.default;
    const cacheKey = new Request(url.origin + '/api/firmware?model=' + model, { method: 'GET' });
    if (!force) {
        const cached = await cache.match(cacheKey);
        if (cached) return cached;
    }

    const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${cfg.dir}?ref=${encodeURIComponent(cfg.branch)}`;
    const ghHeaders = {
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'TYVOR-Saolatek-WebDFU/1.0'
    };

    try {
        const resp = await fetch(apiUrl, { headers: ghHeaders });
        if (resp.status === 404) {
            const out = json({ ok: true, model, status: 'empty', items: [] }, 200, {
                'Cache-Control': 'public, max-age=180'
            });
            await cache.put(cacheKey, out.clone());
            return out;
        }
        if (!resp.ok) {
            return errorJson('GitHub API HTTP ' + resp.status, 502);
        }

        const entries = await resp.json();
        const rawBase = `https://raw.githubusercontent.com/${cfg.owner}/${cfg.repo}/${cfg.branch}/${cfg.dir}/`;
        const items = [];

        if (Array.isArray(entries)) {
            for (const entry of entries) {
                if (entry.type === 'file' && /\.bin$/i.test(entry.name)) {
                    items.push({
                        label: '[GitHub] ' + entry.name.replace(/\.bin$/i, ''),
                        url: rawBase + encodeURIComponent(entry.name),
                        sha256: '',
                        builtAt: '',
                        source: 'github'
                    });
                }
            }

            const dirs = entries.filter(e => e.type === 'dir');
            await Promise.all(dirs.map(async (dir) => {
                const folderRaw = rawBase + encodeURIComponent(dir.name) + '/';
                try {
                    const mResp = await fetch(folderRaw + 'firmware.manifest.json', { headers: ghHeaders });
                    if (mResp.ok) {
                        const m = await mResp.json();
                        const binName = m.file || m.filename || 'firmware.bin';
                        const datePart = m.built_at ? String(m.built_at).slice(0, 10) : '';
                        const sizeKb = m.size ? (m.size / 1024).toFixed(1) + ' KB' : '';
                        const meta = [datePart, sizeKb].filter(Boolean).join(' · ');
                        items.push({
                            label: '[GitHub] ' + (m.version || dir.name) + (meta ? ' (' + meta + ')' : ''),
                            url: folderRaw + encodeURIComponent(binName),
                            sha256: (m.sha256 || '').toLowerCase(),
                            builtAt: m.built_at || dir.name,
                            source: 'github'
                        });
                        return;
                    }
                } catch (_) { }

                try {
                    const dResp = await fetch(dir.url, { headers: ghHeaders });
                    if (dResp.ok) {
                        const subFiles = await dResp.json();
                        const binFile = Array.isArray(subFiles) && subFiles.find(f => f.type === 'file' && /\.bin$/i.test(f.name));
                        if (binFile) {
                            items.push({
                                label: '[GitHub] ' + dir.name + ' (' + binFile.name + ')',
                                url: folderRaw + encodeURIComponent(binFile.name),
                                sha256: '',
                                builtAt: dir.name,
                                source: 'github'
                            });
                        }
                    }
                } catch (_) { }
            }));
        }

        items.sort((a, b) => String(b.builtAt || b.label).localeCompare(String(a.builtAt || a.label)));
        const out = json({ ok: true, model, status: items.length ? 'synced' : 'empty', items }, 200, {
            'Cache-Control': 'public, max-age=300'
        });
        await cache.put(cacheKey, out.clone());
        return out;
    } catch (err) {
        return errorJson('Failed to fetch GitHub releases: ' + err.message, 502);
    }
}

export async function onRequestPost({ request, env }) {
    const body = await readJsonBody(request);
    if (!body) return errorJson('Invalid JSON payload', 400);
    const model = cleanStr(body.model || 'v1', 20);
    const version = cleanStr(body.version, 160);
    const source = cleanStr(body.source || 'github', 30);
    const event = cleanStr(body.event || 'flash_ok', 40);

    await env.DB.prepare(
        'INSERT INTO firmware_logs (model, version, source, event) VALUES (?, ?, ?, ?)'
    ).bind(model, version, source, event).run();

    return json({ ok: true }, 201);
}
