const errorHandler = (err, req, res, next) => {
    console.error('❌ Ошибка:', err.stack);
    
    // Если есть статус — используем его
    const status = err.status || 500;
    const message = err.message || 'Внутренняя ошибка сервера';

    res.status(status).json({
        success: false,
        error: message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

module.exports = errorHandler;