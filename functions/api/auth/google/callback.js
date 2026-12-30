// Handle Google OAuth 2.0 callback, verify user, link/create D1 account, issue tyvor_session cookie
import { cleanStr } from '../../../_lib/http.js';
import { ensureAdminSeeded, getCookie, signJwt, buildSessionCookie } from '../../../_lib/auth.js';

const STATE_COOKIE = 'tyvor_oauth_state';

function clearStateCookie(request) {
    const isHttps = new URL(request.url).protocol === 'https:';
    const secureFlag = isHttps ? '; Secure' : '';
    return `${STATE_COOKIE}=; Path=/api/auth/google; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`;
}

function redirectError(url, request, code) {
    const headers = new Headers();
    headers.set('Location', `${url.origin}/login/?auth_error=${encodeURIComponent(code)}`);
    headers.set('Cache-Control', 'no-store');
    headers.append('Set-Cookie', clearStateCookie(request));
    return new Response(null, { status: 302, headers });
}

function randomMarker() {
    const arr = crypto.getRandomValues(new Uint8Array(16));
    return 'oauth$google$' + Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestGet({ request, env }) {
    const url = new URL(request.url);
    const clientId = (env.GOOGLE_CLIENT_ID || '').trim();
    const clientSecret = (env.GOOGLE_CLIENT_SECRET || '').trim();

    if (!clientId || !clientSecret) {
        return redirectError(url, request, 'google_not_configured');
    }

    const oauthErr = url.searchParams.get('error');
    if (oauthErr) {
        return redirectError(url, request, oauthErr === 'access_denied' ? 'google_cancelled' : 'google_failed');
    }

    const code = url.searchParams.get('code') || '';
    const state = url.searchParams.get('state') || '';
    const rawSavedCookie = getCookie(request, STATE_COOKIE) || '';
    const pipeIdx = rawSavedCookie.indexOf('|');
    const savedState = pipeIdx === -1 ? rawSavedCookie : rawSavedCookie.slice(0, pipeIdx);
    let safeNext = '';
    if (pipeIdx !== -1) {
        try {
            const decoded = decodeURIComponent(rawSavedCookie.slice(pipeIdx + 1));
            if (decoded.startsWith('/') && !decoded.startsWith('//') && !decoded.startsWith('/api/')) {
                safeNext = decoded;
            }
        } catch (_) { }
    }

    if (!code || !state || !savedState || state !== savedState) {
        return redirectError(url, request, 'google_state_mismatch');
    }

    const redirectUri = (env.GOOGLE_REDIRECT_URI || '').trim() || (url.origin + '/api/auth/google/callback');

    try {
        // 1) Exchange authorization code for access token
        const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                code,
                client_id: clientId,
                client_secret: clientSecret,
                redirect_uri: redirectUri,
                grant_type: 'authorization_code'
            }).toString()
        });

        if (!tokenResp.ok) {
            const errBody = await tokenResp.text().catch(() => '');
            console.error('[Google OAuth] token exchange failed:', tokenResp.status, errBody);
            return redirectError(url, request, 'google_token_failed');
        }
        const tokenData = await tokenResp.json();
        const accessToken = tokenData.access_token;
        if (!accessToken) {
            console.error('[Google OAuth] missing access_token in response');
            return redirectError(url, request, 'google_token_failed');
        }

        // 2) Fetch verified user profile from Google OpenID Connect userinfo
        const profileResp = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
            headers: { 'Authorization': 'Bearer ' + accessToken }
        });
        if (!profileResp.ok) {
            const errBody = await profileResp.text().catch(() => '');
            console.error('[Google OAuth] userinfo failed:', profileResp.status, errBody);
            return redirectError(url, request, 'google_profile_failed');
        }
        const profile = await profileResp.json();

        const googleSub = cleanStr(profile.sub, 128);
        const email = cleanStr(profile.email, 160).toLowerCase();
        const emailVerified = profile.email_verified === true || profile.email_verified === 'true';
        const fullName = cleanStr(profile.name || email.split('@')[0], 120);
        const avatarUrl = cleanStr(profile.picture, 500);

        if (!googleSub || !email || !emailVerified) {
            return redirectError(url, request, 'google_email_unverified');
        }

        await ensureAdminSeeded(env);

        // 3) Find existing user by google_sub or email, or create a new partner account
        let user = await env.DB.prepare(
            'SELECT id, email, full_name, company, phone, role, status, google_sub, avatar_url FROM users WHERE google_sub = ?'
        ).bind(googleSub).first();

        if (!user) {
            user = await env.DB.prepare(
                'SELECT id, email, full_name, company, phone, role, status, google_sub, avatar_url FROM users WHERE LOWER(email) = LOWER(?)'
            ).bind(email).first();

            if (user) {
                if (user.status === 'disabled') {
                    return redirectError(url, request, 'account_disabled');
                }
                const nextName = user.full_name || fullName;
                await env.DB.prepare(
                    'UPDATE users SET google_sub = ?, avatar_url = ?, full_name = ? WHERE id = ?'
                ).bind(googleSub, avatarUrl || user.avatar_url || '', nextName, user.id).run();
                user.full_name = nextName;
            } else {
                const res = await env.DB.prepare(
                    `INSERT INTO users (email, password_hash, full_name, company, phone, role, status, google_sub, avatar_url)
                     VALUES (?, ?, ?, '', '', 'partner', 'active', ?, ?)`
                ).bind(email, randomMarker(), fullName, googleSub, avatarUrl).run();
                user = {
                    id: res.meta?.last_row_id,
                    email,
                    full_name: fullName,
                    role: 'partner',
                    status: 'active'
                };
            }
        } else {
            if (user.status === 'disabled') {
                return redirectError(url, request, 'account_disabled');
            }
            if (avatarUrl && avatarUrl !== user.avatar_url) {
                await env.DB.prepare('UPDATE users SET avatar_url = ? WHERE id = ?')
                    .bind(avatarUrl, user.id).run();
            }
        }

        // 4) Issue standard tyvor_session JWT cookie and redirect
        const sessionToken = await signJwt({ uid: user.id, role: user.role }, env.JWT_SECRET);
        const dest = safeNext || (user.role === 'admin' ? '/admin/' : '/login/?auth=google_ok');

        const headers = new Headers();
        headers.set('Location', url.origin + dest);
        headers.set('Cache-Control', 'no-store');
        headers.append('Set-Cookie', clearStateCookie(request));
        headers.append('Set-Cookie', buildSessionCookie(sessionToken, request));
        return new Response(null, { status: 302, headers });
    } catch (err) {
        console.error('[Google OAuth] callback exception:', err && err.message ? err.message : String(err));
        return redirectError(url, request, 'google_failed');
    }
}
