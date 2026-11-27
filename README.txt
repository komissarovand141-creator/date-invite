ПРИГЛАШЕНИЕ НА СВИДАНИЕ — Андрей

Файлы:
- index.html — страница приглашения
- server.js — сервер, отправляющий ответы в Telegram

Chat ID получателя уже указан: 1123632846.
Токен бота НЕ добавлен в файлы проекта. Добавляй его только в защищённые Environment Variables на хостинге.

Локальный запуск (Node.js 18+):
1. Открой терминал в папке проекта.
2. Установи переменную окружения TELEGRAM_BOT_TOKEN с новым токеном от BotFather.
3. Запусти: node server.js
4. Открой http://localhost:3000

Windows PowerShell:
$env:TELEGRAM_BOT_TOKEN='ВСТАВЬ_НОВЫЙ_ТОКЕН_ЛОКАЛЬНО'
node server.js

Публикация:
Загрузить папку проекта в приватный GitHub-репозиторий, затем создать Node Web Service на Render, указать команду запуска `node server.js`, и в Environment Variables добавить TELEGRAM_BOT_TOKEN (только новый токен).
Не публикуй токен в GitHub, код страницы, чат или README.
