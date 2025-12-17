# Хасанов Мухаммаджон — Portfolio

Портфолио на Next.js 16 + Tailwind CSS 4 в стиле bento + Catppuccin: проекты, резюме, заметки и живая активность GitHub.

## Возможности

- Catppuccin темы (4 вкуса) + выбор акцента
- Recent commits с GitHub API
- Click‑counter (локально в памяти; можно включить Neon Postgres)
- Страницы: `/projects`, `/resume`, `/about`, `/notes`
- JetBrains Mono, анимации, адаптив

## Локальный запуск

```bash
cd portfolio-master/portfolio-master
npm install
npm run dev
```

Открыть `http://localhost:3000`.

## Переменные окружения (опционально)

Создай `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://<your-vercel-domain>
GITHUB_TOKEN=<github_pat_optional>
API_SECRET=<random_string_optional>
DATABASE_URL=<neon_connection_string_optional>
```

- Без `DATABASE_URL` счётчик кликов работает в памяти (перезапуск сервера сбрасывает счётчик).
- Без `API_SECRET` эндпоинты `/api/*` не требуют ключ (нормально для локальной разработки).
- `GITHUB_TOKEN` помогает не упираться в лимиты GitHub API.

## Кастомизация

- Данные/ссылки: `src/lib/site.ts`
- Фото: замени `public/me.webp`
- Видео демо: `public/demos/vtb-api-hack-demo.mp4` (подключено в `src/lib/projects.ts`)

