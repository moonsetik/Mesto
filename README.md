# Mesto

Учебный проект: работа с API, вариант 1 — статистика отдельной карточки.

## Запуск
1. Установите Node.js и выполните `npm install`.
2. Скопируйте `.env.example` в `.env.local` и укажите свой токен Mesto в переменной `VITE_MESTO_TOKEN`.
3. `npm run dev` — запуск локального сервера.
4. `npm run build` — сборка.
5. `npm run deploy` — публикация сборки через gh-pages.

Для автоматического деплоя из приватного репозитория создайте секреты `MESTO_TOKEN`, `PUBLIC_PAGES_TOKEN`, `PUBLIC_PAGES_REPO` (владелец/репозиторий). После публикации добавьте сюда фактическую ссылку GitHub Pages. Токен Mesto, используемый в клиентской сборке, доступен в браузере; не используйте в ней секретные токены GitHub.

Основа вёрстки: открытый проект dacorm/mesto (ISC).

[Открыть Mesto на GitHub Pages](https://moonsetik.github.io/Mesto/)
