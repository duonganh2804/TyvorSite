import { json, errorJson, readJsonBody, cleanStr, isValidEmail } from '../_lib/http.js';
import { sendEmail, escHtml } from '../_lib/email.js';

export async function onRequestPost({ request, env }) {
    const body = await readJsonBody(request);
    if (!body) return errorJson('Invalid JSON payload', 400);

    const name = cleanStr(body.name, 120);
    const company = cleanStr(body.company, 160);
    const email = cleanStr(body.email, 160).toLowerCase();
    const phone = cleanStr(body.phone, 40);
    const topic = cleanStr(body.topic || 'General Inquiry', 120);
    const message = cleanStr(body.message, 3000);

    if (!name) return errorJson('Please enter your name.', 400);
    if (!isValidEmail(email)) return errorJson('Please enter a valid email address.', 400);
    if (!message) return errorJson('Please enter your message.', 400);

    const res = await env.DB.prepare(
        `INSERT INTO contacts (name, company, email, phone, topic, message, status)
         VALUES (?, ?, ?, ?, ?, ?, 'new')`
    ).bind(name, company, email, phone, topic, message).run();

    const notifyTo = (env.NOTIFY_EMAIL || 'contact@saolatek.vn').trim();
    const emailResult = await sendEmail(env, {
        to: notifyTo,
        replyTo: email,
        subject: `[TYVOR Contact] ${topic} — ${name}`,
        html: `
            <h2>New Contact Message</h2>
            <p><strong>Name:</strong> ${escHtml(name)}<br/>
            <strong>Company:</strong> ${escHtml(company || 'N/A')}<br/>
            <strong>Email:</strong> ${escHtml(email)}<br/>
            <strong>Phone:</strong> ${escHtml(phone || 'N/A')}<br/>
            <strong>Topic:</strong> ${escHtml(topic)}</p>
            <p>${escHtml(message).replace(/\n/g, '<br/>')}</p>
        `
    });

    return json({
        ok: true,
        id: res.meta?.last_row_id,
        email_status: emailResult.mode
    }, 201);
}
