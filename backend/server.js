'use strict';

require('dotenv').config();

const express = require('express');
const path = require('path');

const contactRoutes = require('./routes/contact');
const calculatorRoutes = require('./routes/calculator');
const errorHandler = require('./middleware/errorHandler');
const rateLimit = require('./middleware/rateLimit');
const security = require('./middleware/security');

const app = express();
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

app.disable('x-powered-by');
app.set('trust proxy', 1); // за прокси (Vercel и т.п.) req.ip — реальный IP клиента

app.use(security);
app.use(express.json({ limit: '10kb' }));

// Статика (фронтенд). Фронтенд и API на одном origin, поэтому CORS не нужен.
app.use(express.static(PUBLIC_DIR, { maxAge: '1h', extensions: ['html'], index: 'index.html' }));

// API: ответы не кэшируем
app.use('/api', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
app.use('/api/contact', rateLimit({ windowMs: 10 * 60 * 1000, max: 5, message: 'Слишком много заявок. Попробуйте позже.' }), contactRoutes);
app.use('/api/calculator', rateLimit({ windowMs: 60 * 1000, max: 60 }), calculatorRoutes);

app.get('/api/health', (req, res) => res.json({ success: true }));

// 404
app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ success: false, error: 'Маршрут не найден' });
    }
    res.status(404).sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.use(errorHandler);

// Локальный запуск: node server.js. На Vercel приложение импортируется как функция.
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`🚀 Сервер BLACK ROAD запущен: http://localhost:${PORT}`);
    });
}

module.exports = app;
