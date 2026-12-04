const express = require('express');
const router = express.Router();
const axios = require('axios');
const { body, validationResult } = require('express-validator');

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

// ============ ВАЛИДАЦИЯ ============
const validateContact = [
    body('name').trim().notEmpty().withMessage('Имя обязательно').isLength({ min: 2, max: 50 }),
    body('phone').trim().notEmpty().withMessage('Телефон обязателен')
        .matches(/^[\+\d\s\-\(\)]{7,20}$/).withMessage('Неверный формат телефона')
];

// ============ ОТПРАВКА В TELEGRAM ============
router.post('/', validateContact, async (req, res) => {
    try {
        // Проверка валидации
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array().map(e => e.msg) 
            });
        }

        const { name, phone, message = '' } = req.body;
        if (!BOT_TOKEN || !CHAT_ID) {
            console.error('Telegram-конфигурация отсутствует');
            return res.status(503).json({
                success: false,
                error: 'Сервис временно недоступен'
            });
        }

        // Формируем красивое сообщение
        const text = `
📩 Новая заявка с сайта BLACK ROAD

👤 Имя: ${name}
📞 Телефон: ${phone}
${message ? `📝 Сообщение: ${message}` : ''}

🕐 ${new Date().toLocaleString('ru-RU')}
        `;

        // Отправка в Telegram
        const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
        const response = await axios.post(url, {
            chat_id: CHAT_ID,
            text: text,
            parse_mode: 'HTML'
        });

        if (response.data.ok) {
            res.status(200).json({ 
                success: true, 
                message: 'Заявка успешно отправлена!' 
            });
        } else {
            throw new Error('Ошибка Telegram API');
        }

    } catch (error) {
        console.error('Ошибка отправки в Telegram:', error.message);
        res.status(500).json({ 
            success: false, 
            error: 'Ошибка сервера. Попробуйте позже.' 
        });
    }
});

module.exports = router;