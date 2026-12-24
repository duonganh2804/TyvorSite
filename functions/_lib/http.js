// Shared HTTP response & validation helpers for Cloudflare Pages Functions

export function json(data, status = 200, extraHeaders = {}) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            ...extraHeaders
        }
    });
}

export function errorJson(message, status = 400) {
    return json({ ok: false, error: message }, status);
}

export async function readJsonBody(request) {
    try {
        const ct = request.headers.get('content-type') || '';
        if (!ct.includes('application/json')) return null;
        return await request.json();
    } catch (_) {
        return null;
    }
}

export function cleanStr(val, maxLen = 500) {
    return String(val ?? '').trim().slice(0, maxLen);
}

export function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
