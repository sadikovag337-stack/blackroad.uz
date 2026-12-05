'use strict';

// eslint-disable-next-line no-unused-vars
module.exports = function errorHandler(err, req, res, next) {
    // Некорректный JSON в теле запроса и т.п. — ошибка клиента
    const status = err.status || err.statusCode || 500;
    if (status >= 500) console.error('❌ Ошибка:', err.stack || err);

    res.status(status).json({
        success: false,
        error: status >= 500 ? 'Внутренняя ошибка сервера' : (err.expose ? err.message : 'Некорректный запрос'),
        code: status >= 500 ? 'server_error' : 'bad_request'
    });
};
