'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');

// Тесты не требуют установленного express: подменяем его заглушкой только для загрузки роутов.
const origLoad = Module._load;
Module._load = function (request, ...rest) {
    if (request === 'express') return { Router: () => ({ post() {} }) };
    return origLoad.call(this, request, ...rest);
};

const { calculate } = require('../lib/pricing');
const { validateContact, buildTelegramText, sendToTelegram, escapeHtml } = require('../lib/contact');
const { contactHandler } = require('../routes/contact');
const { calculatorHandler } = require('../routes/calculator');
const rateLimit = require('../middleware/rateLimit');

function fakeRes() {
    return {
        statusCode: 200, body: null, headers: {},
        status(c) { this.statusCode = c; return this; },
        json(b) { this.body = b; return this; },
        set(k, v) { this.headers[k] = v; return this; }
    };
}

test('калькулятор: корректный расчёт', () => {
    const r = calculate({ workType: 'road', area: 500, material: 'crushed' });
    assert.equal(r.ok, true);
    assert.equal(r.data.total, (45000 + 5000) * 500);
});

test('калькулятор: площадь строкой тоже принимается', () => {
    assert.equal(calculate({ workType: 'yard', area: '10', material: 'asphalt' }).data.total, 350000);
});

test('калькулятор: плохие данные отклоняются', () => {
    for (const bad of [
        { workType: 'x', area: 5, material: 'asphalt' },
        { workType: 'road', area: 0, material: 'asphalt' },
        { workType: 'road', area: 100001, material: 'asphalt' },
        { workType: 'road', area: 1.5, material: 'asphalt' },
        { workType: 'road', area: 'abc', material: 'asphalt' },
        { workType: 'toString', area: 5, material: 'asphalt' },
        { workType: 'road', area: 5, material: '__proto__' },
        null
    ]) assert.equal(calculate(bad).ok, false, JSON.stringify(bad));
});

test('заявка: валидация', () => {
    assert.equal(validateContact({ name: 'Али', phone: '+998 90 123 45 67' }).ok, true);
    assert.equal(validateContact({ name: 'А', phone: '+998901234567' }).ok, false);
    assert.equal(validateContact({ name: 'Али', phone: '12-3' }).ok, false);
    assert.equal(validateContact({ name: 'Али', phone: '+998901234567', message: 'x'.repeat(1001) }).ok, false);
    assert.equal(validateContact({}).ok, false);
});

test('telegram: пользовательский ввод экранируется', () => {
    const t = buildTelegramText({ name: '<b>Hack</b>', phone: '+998901234567', message: 'a & <i>b</i>' });
    assert.ok(!t.includes('<b>Hack'));
    assert.ok(t.includes('&lt;b&gt;Hack&lt;/b&gt;'));
    assert.ok(t.includes('a &amp; &lt;i&gt;b&lt;/i&gt;'));
    assert.equal(escapeHtml('<>&'), '&lt;&gt;&amp;');
});

test('telegram: ошибка API не раскрывает токен', async () => {
    const fetchImpl = async () => ({ ok: false, status: 401, json: async () => ({ ok: false, description: 'Unauthorized' }) });
    await assert.rejects(
        sendToTelegram({ token: 'SECRET_TOKEN', chatId: '1', text: 'x', fetchImpl }),
        (e) => !e.message.includes('SECRET_TOKEN') && e.message.includes('401')
    );
});

test('contactHandler: успех, honeypot, ошибки', async () => {
    process.env.BOT_TOKEN = 't'; process.env.CHAT_ID = '1';
    const realFetch = global.fetch;
    let calls = 0;
    global.fetch = async () => { calls++; return { ok: true, status: 200, json: async () => ({ ok: true }) }; };
    try {
        let res = fakeRes();
        await contactHandler({ body: { name: 'Али', phone: '+998901234567' } }, res);
        assert.equal(res.body.success, true); assert.equal(calls, 1);

        res = fakeRes();
        await contactHandler({ body: { name: 'Бот', phone: '+998901234567', website: 'spam.com' } }, res);
        assert.equal(res.body.success, true); assert.equal(calls, 1, 'honeypot не должен слать в Telegram');

        res = fakeRes();
        await contactHandler({ body: { name: '', phone: '' } }, res);
        assert.equal(res.statusCode, 400);

        global.fetch = async () => { throw new Error('network'); };
        res = fakeRes();
        await contactHandler({ body: { name: 'Али', phone: '+998901234567' } }, res);
        assert.equal(res.statusCode, 502);

        delete process.env.BOT_TOKEN;
        res = fakeRes();
        await contactHandler({ body: { name: 'Али', phone: '+998901234567' } }, res);
        assert.equal(res.statusCode, 503);
    } finally { global.fetch = realFetch; }
});

test('calculatorHandler', () => {
    let res = fakeRes();
    calculatorHandler({ body: { workType: 'repair', area: 2, material: 'bitumen' } }, res);
    assert.equal(res.body.data.total, 56000);
    res = fakeRes();
    calculatorHandler({ body: {} }, res);
    assert.equal(res.statusCode, 400);
});

test('rateLimit: блокирует после лимита', () => {
    const rl = rateLimit({ windowMs: 1000, max: 2 });
    let passed = 0;
    for (let i = 0; i < 3; i++) {
        const res = fakeRes();
        rl({ ip: '1.1.1.1' }, res, () => passed++);
        if (i === 2) assert.equal(res.statusCode, 429);
    }
    assert.equal(passed, 2);
});
