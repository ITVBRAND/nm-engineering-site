# nm-front

Nuxt-фронт для NM Engineering (headless WordPress через **REST** `/wp-json`).

## Environment

Create `nm-front/.env` (not committed):

```env
NUXT_PUBLIC_WP_ORIGIN=https://nm-engine.local
NUXT_PUBLIC_WP_ASSET_HOST=https://nm-engine.local
# Публичный URL Nuxt (canonical / OG; Yoast в WP может отдавать nm-engine.local — фронт подменяет)
NUXT_PUBLIC_SITE_URL=https://nm-engineering.tech
# При необходимости — явные URL для Yoast get_head (если в WP другие пути):
# NUXT_PUBLIC_YOAST_HOME_URL=https://nm-engine.local/
# NUXT_PUBLIC_YOAST_ABOUT_URL=https://nm-engine.local/about/
# NUXT_PUBLIC_YOAST_NEWS_URL=https://nm-engine.local/news/
# Кэш / вебхук (этап 4) — совпадает с NM_WP_WEBHOOK_SECRET в wp-config.php
NUXT_WP_WEBHOOK_SECRET=change-me-long-random

# Forms → Fluent Forms (этап 3)
# Тот же секрет, что NM_FORM_SUBMIT_SECRET в public/wp-config.php
NUXT_FORM_SUBMIT_SECRET=change-me-long-random
# ID формы «Технический запрос» в Fluent Forms (All Forms → ID в URL)
NUXT_FF_TECHNICAL_FORM_ID=1
# Имена полей в Fluent Forms (Form → Preview → name атрибут), при необходимости:
# NUXT_FF_TECHNICAL_FIELD_NAME=input_text
# NUXT_FF_TECHNICAL_FIELD_CONTACT=input_text_1
# NUXT_FF_TECHNICAL_FIELD_AREA=dropdown
# NUXT_FF_TECHNICAL_FIELD_TASK=message
# NUXT_FF_TECHNICAL_FIELD_SOURCE=input_text_2
```

### Yoast SEO (headless)

Включите в Yoast **REST API endpoint** (Site features). Фронт читает:

- `GET /wp-json/yoast/v1/get_head?url=…` — главная, «О компании», архив журнала;
- поле `yoast_head_json` в `wp/v2/posts` — отдельные записи.

Мета правятся только в админке WordPress (Yoast). В `.env` задайте `NUXT_PUBLIC_SITE_URL` — canonical и schema переписываются с `NUXT_PUBLIC_WP_ORIGIN` на публичный домен.

**Статические маршруты Nuxt:** создайте в WP страницы со slug `about` и `news` (или задайте `NUXT_PUBLIC_YOAST_*_URL`), для главной настройте SEO в Yoast → «Главная страница» / аналог.

После сохранения в WP срабатыает revalidation (этап 4) — HTML/кэш страниц обновится.

### WordPress: формы

1. Установите **Fluent Forms** (FluentSMTP уже для почты — настроите позже).
2. Создайте форму **«Технический запрос»** с полями: имя/компания, контакт, направление (select), задача (textarea), опционально скрытое «источник».
3. В `public/wp-config.php` перед `That's all, stop editing!`:

```php
define('NM_FORM_SUBMIT_SECRET', 'тот же секрет, что NUXT_FORM_SUBMIT_SECRET');
```

4. MU-плагин `public/wp-content/mu-plugins/nm-headless-forms.php` уже подключает REST `POST /wp-json/nm/v1/forms/submit`.

Одна форма используется на главной, «О компании», архиве и статье журнала (блок `HomeContact`). Отклики на вакансии — по-прежнему `mailto:`.

### Кэш, ISR и обновление после публикации

В **production** для `/`, `/about`, `/news`, `/news/**` включён **SWR** (см. `nuxt.config.ts` → `routeRules`).

После сохранения записи `post` MU-плагин `public/wp-content/mu-plugins/nm-headless-revalidate.php` вызывает:

`POST /api/cache/revalidate` с заголовком `X-NM-Webhook-Secret`.

В `public/wp-config.php` (рядом с секретом форм):

```php
define('NM_WP_WEBHOOK_SECRET', 'тот же, что NUXT_WP_WEBHOOK_SECRET');
define('NM_NUXT_REVALIDATE_URL', 'https://ваш-nuxt-домен/api/cache/revalidate');
// Локально при npm run dev, например:
// define('NM_NUXT_REVALIDATE_URL', 'http://127.0.0.1:3000/api/cache/revalidate');
```

Рубрики журнала — стандартные **категории WordPress** (`/news?category=slug`). Пустые категории скрыты; названия как в макете (например «Испытания», «Разработки», «Технологии») задаются в админке WP.

Обложки постов — компонент `WpImg` (`@nuxt/image`) для `/wp-content/…` и удалённых URL.

### CI

Workflow `.github/workflows/nm-front.yml`: `npm ci`, `npm run typecheck`, `npm run build`.

## Develop

```bash
npm run dev
```

WordPress REST is proxied to `NUXT_PUBLIC_WP_ORIGIN` via `/wp-json` (dev + production `routeRules`).

## Assets

Global styles and scripts from `verstka/` live under `assets/`; static images/fonts for templates under `public/assets/`.