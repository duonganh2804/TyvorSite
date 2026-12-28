// Web Crypto PBKDF2 password hashing + HMAC-SHA256 JWT + HttpOnly cookie session
const COOKIE_NAME = 'tyvor_session';
const TOKEN_TTL_SEC = 7 * 24 * 3600; // 7 days

function toBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
    const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
    const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
}

export async function hashPassword(password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
        key,
        256
    );
    return `pbkdf2$${toBase64Url(salt)}$${toBase64Url(new Uint8Array(bits))}`;
}

export async function verifyPassword(password, storedHash) {
    if (!storedHash || !storedHash.startsWith('pbkdf2$')) return false;
    const parts = storedHash.split('$');
    if (parts.length !== 3) return false;
    const salt = fromBase64Url(parts[1]);
    const expected = fromBase64Url(parts[2]);
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
        key,
        256
    ));
    if (bits.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < bits.length; i++) diff |= bits[i] ^ expected[i];
    return diff === 0;
}

async function hmacSign(dataStr, secret) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw',
        enc.encode(secret || 'tyvor-dev-secret'),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(dataStr));
    return toBase64Url(new Uint8Array(sig));
}

export async function signJwt(payload, secret) {
    const header = toBase64Url(new TextEncoder().encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
    const body = toBase64Url(new TextEncoder().encode(JSON.stringify({
        ...payload,
        exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SEC
    })));
    const sig = await hmacSign(`${header}.${body}`, secret);
    return `${header}.${body}.${sig}`;
}

export async function verifyJwt(token, secret) {
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const expectedSig = await hmacSign(`${parts[0]}.${parts[1]}`, secret);
    if (parts[2] !== expectedSig) return null;
    try {
        const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[1])));
        if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
        return payload;
    } catch (_) {
        return null;
    }
}

export function buildSessionCookie(token, request) {
    const isHttps = new URL(request.url).protocol === 'https:';
    const secureFlag = isHttps ? '; Secure' : '';
    return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${TOKEN_TTL_SEC}${secureFlag}`;
}

export function clearSessionCookie(request) {
    const isHttps = new URL(request.url).protocol === 'https:';
    const secureFlag = isHttps ? '; Secure' : '';
    return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`;
}

export function getCookie(request, name) {
    const raw = request.headers.get('cookie') || '';
    for (const part of raw.split(';')) {
        const idx = part.indexOf('=');
        if (idx === -1) continue;
        if (part.slice(0, idx).trim() === name) {
            return part.slice(idx + 1).trim();
        }
    }
    return null;
}

export async function getAuthUser(request, env) {
    const token = getCookie(request, COOKIE_NAME);
    if (!token) return null;
    const payload = await verifyJwt(token, env.JWT_SECRET);
    if (!payload || !payload.uid) return null;
    const user = await env.DB.prepare(
        'SELECT id, email, full_name, company, phone, role, status, avatar_url, created_at FROM users WHERE id = ?'
    ).bind(payload.uid).first();
    if (!user || user.status === 'disabled') return null;
    return user;
}

export async function ensureAdminSeeded(env) {
    const adminEmail = (env.ADMIN_EMAIL || 'admin@saolatek.vn').toLowerCase().trim();
    const adminPass = env.ADMIN_PASSWORD || 'Saolatek@2026';
    const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(adminEmail).first();
    if (!existing) {
        const hash = await hashPassword(adminPass);
        await env.DB.prepare(
            'INSERT INTO users (email, password_hash, full_name, company, role, status) VALUES (?, ?, ?, ?, ?, ?)'
        ).bind(adminEmail, hash, 'Saolatek Admin', 'Saolatek Co., Ltd.', 'admin', 'active').run();
    }
}
