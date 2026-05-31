# React-клиент (Telegram Mini App)

Базовый фронтенд для веба, который затем открывается в Telegram WebView.

## Быстрый старт

1. Установи Node.js 20+.
2. Установи зависимости: `npm install`.
3. Скопируй `.env.example` в `.env`.
4. Запусти: `npm run dev`.

## Что уже есть

- React + TypeScript + Vite.
- Базовый роутинг (`/`, `/tasks`).
- Инициализация Telegram WebApp (`ready`, `expand`).
- Базовый API-клиент (`src/api/client.ts`).

## Дальше

- Перенести UI из макетов Figma.
- Подключить реальные ручки бэкенда.
- Добавить состояние загрузки/ошибок и форму авторизации через initData.
