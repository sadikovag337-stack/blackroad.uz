# BLACK ROAD

Сайт компании по укладке асфальта и дорожным работам (RU / UZ / EN): услуги, калькулятор стоимости, заявки в Telegram.

## Запуск

Нужен Node.js 18+.

```bash
cd backend
npm install
cp .env.example .env     # Windows PowerShell: copy .env.example .env
# впишите BOT_TOKEN и CHAT_ID в backend/.env
npm start
```

Сайт откроется на http://localhost:3000.

Без `BOT_TOKEN` и `CHAT_ID` сайт работает, но форма заявки вернёт «Сервис временно недоступен».

## Тесты

```bash
cd backend
npm test
```

## Структура

```
public/              фронтенд (index.html, css/, js/main.js, js/i18n.js)
backend/server.js    Express-сервер (статика + API)
backend/routes/      /api/contact, /api/calculator
backend/lib/         логика: расчёт цены, валидация и отправка в Telegram
backend/middleware/  лимит запросов, заголовки безопасности, обработчик ошибок
backend/test/        unit-тесты (node:test): расчёты, валидация, Telegram, заголовки, паритет переводов
```

## Ошибки API и переводы

Бэкенд отдаёт в ошибках стабильное поле `code` (`bad_phone`, `bad_area`, `rate_limited`, `send_failed` …).
Фронтенд показывает текст из `i18n.js` по ключу `err_<code>`, поэтому ошибки видны на языке пользователя.
Добавляя новый `code` на бэкенде, добавьте `err_<code>` во все три языка — тест `переводы` это проверит.

## Безопасность

- `backend/.env` с токеном бота **никогда не коммитьте и не отправляйте** (он в `.gitignore`). Если файл с реальным токеном где-то светился — перевыпустите токен у @BotFather (`/revoke`).
- Лимит запросов хранится в памяти инстанса: на Vercel это защита от грубого спама, не от целенаправленной атаки.

## Деплой на Vercel

В `vercel.json` Express-приложение подключено как serverless-функция. В настройках проекта Vercel задайте переменные окружения `BOT_TOKEN` и `CHAT_ID`. Файл `.env` в репозиторий не коммитьте.

## Что поменять под себя

- Телефон `+998 90 000 00 00` в `public/index.html` — placeholder, замените на реальный (3 места в файле: hero и контакты).
- Цены калькулятора — `backend/lib/pricing.js`.
- Тексты и переводы — `public/js/i18n.js`.
