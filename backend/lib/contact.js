'use strict';

const PHONE_RE = /^[+\d\s\-()]{7,20}$/;

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

/** Валидация заявки. Возвращает { ok, errors, codes, data }. */
function validateContact(body) {
    const src = body || {};
    const name = String(src.name || '').trim();
    const phone = String(src.phone || '').trim();
    const message = String(src.message || '').trim();
    const errors = [];
    const codes = [];
    const fail = (code, message) => { codes.push(code); errors.push(message); };

    if (name.length < 2 || name.length > 50) fail('bad_name', 'Имя должно содержать от 2 до 50 символов');

    const digits = phone.replace(/\D/g, '');
    if (!PHONE_RE.test(phone) || digits.length < 9 || digits.length > 15) {
        fail('bad_phone', 'Неверный формат телефона');
    }

    if (message.length > 1000) fail('bad_message', 'Сообщение слишком длинное (максимум 1000 символов)');

    return { ok: errors.length === 0, errors, codes, data: { name, phone, message } };
}

/** Текст сообщения для Telegram (parse_mode=HTML, пользовательский ввод экранирован). */
function buildTelegramText({ name, phone, message }, date = new Date()) {
    const lines = [
        '📩 <b>Новая заявка с сайта BLACK ROAD</b>',
        '',
        `👤 Имя: ${escapeHtml(name)}`,
        `📞 Телефон: ${escapeHtml(phone)}`
    ];
    if (message) lines.push(`📝 Сообщение: ${escapeHtml(message)}`);
    lines.push('', `🕐 ${date.toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent' })}`);
    return lines.join('\n').slice(0, 4000);
}

/** Отправка в Telegram через встроенный fetch (Node 18+). */
async function sendToTelegram({ token, chatId, text, fetchImpl = fetch, timeoutMs = 8000 }) {
    const res = await fetchImpl(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
            disable_web_page_preview: true
        }),
        signal: AbortSignal.timeout(timeoutMs)
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
        // токен в сообщение не попадает
        throw new Error(`Telegram API error: HTTP ${res.status} ${json.description || ''}`.trim());
    }
    return json;
}

module.exports = { validateContact, buildTelegramText, sendToTelegram, escapeHtml };
