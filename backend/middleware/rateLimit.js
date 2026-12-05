'use strict';

/**
 * Простой in-memory лимитер по IP (без внешних зависимостей).
 * На serverless (Vercel) счётчик живёт в пределах одного инстанса — это защита
 * от грубого спама, а не от целенаправленной атаки.
 */
function rateLimit({ windowMs, max, message = 'Слишком много запросов. Попробуйте позже.' }) {
    const hits = new Map();

    const timer = setInterval(() => {
        const now = Date.now();
        for (const [key, entry] of hits) if (entry.reset <= now) hits.delete(key);
    }, windowMs);
    if (timer.unref) timer.unref();

    return (req, res, next) => {
        const key = req.ip || 'unknown';
        const now = Date.now();
        let entry = hits.get(key);
        if (!entry || entry.reset <= now) {
            entry = { count: 0, reset: now + windowMs };
            hits.set(key, entry);
        }
        entry.count += 1;
        if (entry.count > max) {
            res.set('Retry-After', String(Math.ceil((entry.reset - now) / 1000)));
            return res.status(429).json({ success: false, error: message, code: 'rate_limited' });
        }
        next();
    };
}

module.exports = rateLimit;
