// Resend Email API helper (free 3,000 emails/month) with graceful local-dev console logging

export async function sendEmail(env, { to, subject, html, replyTo }) {
    const apiKey = (env.RESEND_API_KEY || '').trim();
    const from = (env.RESEND_FROM || 'TYVOR Saolatek <onboarding@resend.dev>').trim();

    if (!apiKey) {
        console.log('[TYVOR Email Preview - RESEND_API_KEY not set]', { from, to, subject });
        return { sent: false, mode: 'local-preview' };
    }

    try {
        const resp = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from,
                to: Array.isArray(to) ? to : [to],
                subject,
                html,
                ...(replyTo ? { reply_to: replyTo } : {})
            })
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
            console.error('[Resend Error]', resp.status, data);
            return { sent: false, mode: 'error', status: resp.status };
        }
        return { sent: true, mode: 'resend', id: data.id };
    } catch (err) {
        console.error('[Resend Fetch Error]', err);
        return { sent: false, mode: 'error' };
    }
}

export function escHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
