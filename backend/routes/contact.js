'use strict';

const express = require('express');
const { validateContact, buildTelegramText, sendToTelegram } = require('../lib/contact');

const router = express.Router();

async function contactHandler(req, res) {
    // Honeypot: настоящие пользователи это поле не видят и не заполняют.
    if (req.body && req.body.website) {
        return res.json({ success: true });
    }

    const result = validateContact(req.body);
    if (!result.ok) {
        return res.status(400).json({ success: false, error: result.errors[0], errors: result.errors, code: result.codes[0] });
    }

    const token = process.env.BOT_TOKEN;
    const chatId = process.env.CHAT_ID;
    if (!token || !chatId) {
        console.error('Не заданы BOT_TOKEN / CHAT_ID');
        return res.status(503).json({ success: false, error: 'Сервис временно недоступен', code: 'unavailable' });
    }

    try {
        await sendToTelegram({ token, chatId, text: buildTelegramText(result.data) });
        return res.json({ success: true });
    } catch (error) {
        console.error('Ошибка отправки в Telegram:', error.message);
        return res.status(502).json({ success: false, error: 'Не удалось отправить заявку. Попробуйте позже.', code: 'send_failed' });
    }
}

router.post('/', contactHandler);

module.exports = router;
module.exports.contactHandler = contactHandler;
