@AGENTS.md

# Сайт-портфоліо Polina Semak

## Проєкт і стек

Сайт-портфоліо дизайнерки: Home, Work, кейс ClearPath, Services, About, Contact. Дизайн-система з Figma «Polina Semak Portfolio Website».

- Next.js (App Router), TypeScript, Tailwind CSS v4.
- Storybook (`@storybook/nextjs-vite`) показує токени й компоненти окремо від сайту.
- Токени живуть лише в блоці `@theme` у [src/app/globals.css](src/app/globals.css), шрифти підключені в [src/app/fonts.ts](src/app/fonts.ts). Якщо цей файл і `@theme` розходяться, правда в `@theme`.
- Спільні тексти сайту: [src/lib/site.ts](src/lib/site.ts). Тексти й дрібні дизайнерські рішення беремо з попереднього сайту `polina-semak-portfolio` (`~/Desktop/Portfolio`); якщо вони розходяться з Figma, перемагає він.

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Hex тут лише довідка, правда в `@theme`. Стандартна палітра Tailwind скинута. Класи: `bg-*`, `text-*`, `border-*` з іменем токена (наприклад `bg-accent`, `text-ink`, `border-line`).

| Токен | Hex | Для чого |
|---|---|---|
| `canvas` | `#e9e7e2` | фон сторінки (`bg-canvas`) |
| `surface` | `#f4f3ef` | картки, поля; текст на синьому й темному (`text-surface`) |
| `line` | `#c9c6bf` | розділювачі й рамки карток; не межа поля форми |
| `accent` | `#1d3bff` | синій: головна дія, посилання, активні стани |
| `ink` | `#111110` | основний текст; фон темних секцій |
| `ink-muted` | `#63605a` | приглушений текст; межа поля форми й кнопки без заливки |
| `danger` | `#b3261e` | помилка на світлому: текст і межа поля |
| `danger-on-accent` | `#ffd0c8` | помилка у формі на синьому фоні |
| `ink-muted-dark` | `#a8a59e` | приглушений текст на темному |
| `line-dark` | `#3a3936` | лінії на темному |

- Кольору `white` немає: текст на кнопці `accent` має клас `text-surface`.
- Прозорість (`color-mix` з токена) допустима, нових кольорів не додаємо. Сітка: утиліти `blueprint-grid`, `blueprint-grid-on-accent`, `blueprint-grid-on-ink`.

## Типографіка

Шрифти: `font-sans` (Inter), `font-mono` (IBM Plex Mono), `font-hand` (Homemade Apple, лише латиниця), `font-marker` (Nanum Pen Script, лише велике число в `ProofNumber`).

| Клас | Де |
|---|---|
| `text-caption` | мітки; `text-caption font-mono uppercase`, номер: `text-caption font-mono font-medium` |
| `text-ui` | меню, кнопки, посилання |
| `text-small`, `text-body`, `text-lead` | основний текст |
| `text-title` | назви в картках і рядках |
| `text-heading`, `text-page`, `text-display` | заголовки секції, сторінки, першого екрана |
| `text-proof`, `text-marker`, `text-hand` | велике число, число-маркер, рукописний акцент |
| `text-display-sm`, `text-display-md`, `text-display-fluid` | перший екран Home на вузьких екранах (від 480, 640 і 768 px) |

Значення: розмір / висота рядка / трекінг / жирність (в дужках мобільні).

| Клас | Значення |
|---|---|
| `text-caption` | 13 / 1,4 / +2% / 400 (з номером 500) |
| `text-ui` | 16 / 1,2 / −1% / 500 |
| `text-small` | 16 / 1,5 / −1% / 400 |
| `text-body` | 18 / 1,5 / −1,5% / 400 |
| `text-lead` | 20 / 1,5 / −1,5% / 400 |
| `text-title` | 24 / 1,2 / −2,5% / 600 (20 / 1,25 / −2%) |
| `text-heading` | 44 / 1,05 / −4% / 600 (32 / 1,08 / −3,5%) |
| `text-page` | 72 / 0,98 / −4,5% / 600 (40 / 1,02 / −4%) |
| `text-display` | 96 / 0,95 / −5% / 600 (44 / 0,98 / −4,5%) |
| `text-proof` | 134 / 1,0 / −6% / 600 (83) |
| `text-marker` | 232 / 0,8 / 0 / 400 (148) |
| `text-hand` | 22 / 1,5 / 0 / 400 |
| `text-display-sm`, `-md`, `-fluid` | 56, 72, від 44 до 96 px |

Висота рядка, трекінг і жирність задані парами в `@theme`. Нижче 768 px `title`, `heading`, `page`, `display`, `proof`, `marker` самі беруть мобільні значення: клас у компоненті той самий.

## Відступи, радіуси й пропорції

- Відступи: лише 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8 (`p-4`, `gap-6`).
- Радіуси: `rounded-control` (кнопки, поля) і `rounded-card` (картки), обидва 0. `rounded-full` лише для `CalloutMarker` і лупи.
- Пропорції картинок: `aspect-cover` (8:5), `aspect-screen` (16:9), `aspect-wide` (21:10), `aspect-phone` (9:19,5), `aspect-portrait` (4:5).
- Токени розкладки: `max-w-page` (1440 px), `py-section` (140 px; 72 на мобільному), `py-section-compact` (112 px). Точка зламу `xs` = 480 px.

Розміри сторінки: ширина контенту 1440 px (поля 240 px з боків на екрані 1920; на мобільному екран 402, поля 20); колонка-мітка + текст 220 + 1196 px; відстань між секціями 140 px (Home), 112 px (кейс), 72 px на мобільному.

## Компоненти

Кожен компонент у `src/components/<Назва>/`, поруч історія `<Назва>.stories.tsx` (одна історія з Controls і docs).

| Компонент | Варіанти й стани |
|---|---|
| `Button` | `primary`, `secondary`, `inverse`, `inverse-outline`; розміри `md`, `lg`; `arrow`, `href`, `fullWidthOnMobile`; hover, focus, disabled через `aria-disabled` + `disabledReason` |
| `FormField` | підпис над полем; hover, focus, заповнене, помилка (`danger`, іконка, текст), disabled; `tone="accent"`, `multiline` |
| `ContactForm` | форма на синьому; стани sending, failed, sent; сервер `src/app/api/contact/route.ts` (змінна `RESEND_API_KEY`) |
| `WorkCard`, `WorkEntry` | картка й запис роботи; hover (рамка `ink`), focus (контур `ink`) |
| `Navigation` | пункт з кодом аркуша (`A-02`): hover, focus, активний (`aria-current`); `tone="accent"`; нижче 1024 px згортається в кнопку |
| `SiteHeader`, `SiteFooter` | шапка (`tone` `canvas` або `accent`) і футер «Sheet index» |
| `Section`, `PageHead`, `TitleBlock` | секція (`canvas`, `ink`, `accent`), верх внутрішньої сторінки, штамп аркуша |
| `ProjectShot`, `Figure`, `Photo` | скріншот (чорно-білий, колір при наведенні, мітки, лупа, `mobile` для телефона), ілюстрація з підписом, фото |
| `ProofNumber`, `RowList`, `ProcessSteps`, `PackageCard`, `ConceptNote`, `CalloutMarker`, `TextLink`, `VancouverClock` | блоки контенту |
| `SandTitle`, `MorphCompare`, `ScrollEffects` | ефекти: заголовок із піску, порівняння каркас → сайт, поява при прокрутці (`data-reveal-group`, `data-still`, `data-draw`, `data-focus`, `data-scroll-colour`); при «зменшити рух» усе статично |

## Правила

- Кольори, розміри тексту, радіуси й пропорції беруться тільки з токенів. Нових кольорів не додавати.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-md`), не використовувати: вони мовчки не працюють.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px (2, 3, 4, 6, 8 у класах).
- Токени розкладки (`max-w-page`, `py-section`) лише на сторінках і в оболонках сторінки (`Section`, `PageHead`, `SiteHeader`, `SiteFooter`).
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#2B4BDB]`) заборонені.
- Готові компоненти використовувати замість нових. Якщо елемента немає, спершу перелічи, чого бракує, і запитай.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled; поле форми ще й помилку.
- Вимкнена кнопка: `aria-disabled` з поясненням (`disabledReason`, `aria-describedby`), а не лише `disabled`.
- Картинки лежать у `src/assets` і імпортуються (`import cover from "@/assets/..."`), не з `public/`.
- Після змін у компоненті оновити його історію й документацію в Storybook, а за потреби таблицю компонентів тут.
- Технічні розміри ефектів лишаються в коді (виліт полотна «піску», ширина плаваючих блоків `w-64`, лупа 64 px, ручка Morph 32 px).

## Посилання

- План сайту: [`docs/План проєкту сайт-портфоліо.html`](<docs/План проєкту сайт-портфоліо.html>) (тека `docs/` лише на моєму комп'ютері, в Git не потрапляє).
- Storybook: `npm run storybook` (http://localhost:6006), розділ Components; на сайті `/storybook` (збирається в `public/storybook` командою `npm run build`).
- Figma: файл `BgnXsP9OhbOPiXXywFKAjM`, «Polina Semak Portfolio Website».
