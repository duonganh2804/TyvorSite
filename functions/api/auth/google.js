// Initiate Google OAuth 2.0 Authorization Code Flow
const STATE_COOKIE = 'tyvor_oauth_state';

function randomHex(bytesLen) {
    const arr = crypto.getRandomValues(new Uint8Array(bytesLen));
    return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestGet({ request, env }) {
    const url = new URL(request.url);
    const clientId = (env.GOOGLE_CLIENT_ID || '').trim();
    const clientSecret = (env.GOOGLE_CLIENT_SECRET || '').trim();

    if (!clientId || !clientSecret) {
        return Response.redirect(url.origin + '/login/?auth_error=google_not_configured', 302);
    }

    const state = randomHex(24);
    const rawNext = (url.searchParams.get('next') || '').trim();
    const safeNext = (rawNext.startsWith('/') && !rawNext.startsWith('//') && !rawNext.startsWith('/api/'))
        ? rawNext.slice(0, 240)
        : '';
    const redirectUri = (env.GOOGLE_REDIRECT_URI || '').trim() || (url.origin + '/api/auth/google/callback');

    const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    authUrl.searchParams.set('client_id', clientId);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('scope', 'openid email profile');
    authUrl.searchParams.set('state', state);
    authUrl.searchParams.set('prompt', 'select_account');

    const isHttps = url.protocol === 'https:';
    const secureFlag = isHttps ? '; Secure' : '';
    const cookieVal = safeNext ? `${state}|${encodeURIComponent(safeNext)}` : state;
    const stateCookie = `${STATE_COOKIE}=${cookieVal}; Path=/api/auth/google; HttpOnly; SameSite=Lax; Max-Age=600${secureFlag}`;

    return new Response(null, {
        status: 302,
        headers: {
            'Location': authUrl.toString(),
            'Set-Cookie': stateCookie,
            'Cache-Control': 'no-store'
        }
    });
}
