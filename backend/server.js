require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Импорт маршрутов
const contactRoutes = require('./routes/contact');
const calculatorRoutes = require('./routes/calculator');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// ============ MIDDLEWARE ============
app.use(cors()); // Разрешаем запросы с фронтенда
app.use(express.json()); // Парсим JSON
app.use(express.urlencoded({ extended: true })); // Парсим form-data

// Раздача статичных файлов (фронтенд)
app.use(express.static(path.join(__dirname, '../public')));

// ============ МАРШРУТЫ ============
app.use('/api/contact', contactRoutes);
app.use('/api/calculator', calculatorRoutes);

// Обработка 404
app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ success: false, error: 'Маршрут не найден' });
    }
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Глобальный обработчик ошибок
app.use(errorHandler);

// ============ ЗАПУСК СЕРВЕРА ============
app.listen(PORT, () => {
    console.log(`🚀 Сервер BLACK ROAD запущен на порту ${PORT}`);
    console.log(`📍 http://localhost:${PORT}`);
});