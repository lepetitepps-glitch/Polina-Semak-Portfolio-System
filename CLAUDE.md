@AGENTS.md

# Сайт-портфоліо Polina Semak

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Чернетка з макета Figma («Polina Semak Portfolio Website»). Позначки: [шар] прочитано зі змінних і шарів Figma, [округлено] зведено до системи, [пропозиція] у макеті немає, запропоновано. Значення живуть лише в `@theme` у `globals.css`; тут вони як довідка. Якщо тут і в `@theme` розбіжність, правда в `@theme`.

### Кольори

| Роль | Hex | Позначка |
|---|---|---|
| `canvas` (фон сторінки) | `#e9e7e2` | [шар] |
| `surface` (картки, поля; текст на синьому й темному) | `#f4f3ef` | [шар] |
| `line` (розділювачі, рамки карток) | `#c9c6bf` | [шар] |
| `accent` | `#1d3bff` | [шар] |
| `ink` (текст; також фон темних секцій) | `#111110` | [шар] |
| `ink-muted` | `#63605a` | [шар] |
| `danger` (текст і межа поля в помилці на світлому) | `#b3261e` | [пропозиція] |
| `danger-on-accent` (помилка у формі на синьому) | `#ffd0c8` | [пропозиція] |
| `ink-muted-dark` (приглушений текст на темному) | `#a8a59e` | [шар] |
| `line-dark` (лінії на темному) | `#3a3936` | [шар] |

- `white` із Figma не беремо: текст на кнопці `accent` робимо кольором `surface`.
- Межа поля форми й кнопки без заливки: не `line` (контраст 1,4:1). На синьому форма має межу `surface`.
- Прозорість (підказка поля `surface` 85%, лінія форми 50%, клітинки курсор-сітки `accent` 5/12/26%) не токени кольору.

### Шрифти

| Роль | Значення |
|---|---|
| `font-sans` | Inter (у макеті Inter замінює задуманий Inter Tight) |
| `font-mono` | IBM Plex Mono |
| `font-hand` | Homemade Apple |
| `font-marker` | Nanum Pen Script (лише велике число в блоці доказу; як на попередньому сайті) |

### Розміри тексту

Розмір / висота рядка / трекінг / жирність. У дужках мобільна версія.

| Роль | Значення |
|---|---|
| `text-caption` (мітки, великі літери, mono) | 13 / 1,4 / +2% / 400 |
| `text-caption` з номером (01, 02…) | те саме, 500, без великих літер |
| `text-ui` (меню, кнопки, посилання) | 16 / 1,2 / −1% / 500 |
| `text-small` | 16 / 1,5 / −1% / 400 |
| `text-body` | 18 / 1,5 / −1,5% / 400 |
| `text-lead` | 20 / 1,5 / −1,5% / 400 |
| `text-title` (назви в картках і рядках) | 24 / 1,2 / −2,5% / 600 (20 / 1,25 / −2%) |
| `text-heading` | 44 / 1,05 / −4% / 600 (32 / 1,08 / −3,5%) |
| `text-page` (заголовок сторінки) | 72 / 0,98 / −4,5% / 600 (40 / 1,02 / −4%) |
| `text-display` | 96 / 0,95 / −5% / 600 (44 / 0,98 / −4,5%) |
| `text-proof` (велике число) | 134 / 1,0 / −6% / 600 (83 / 1,0 / −6%) |
| `text-marker` (число-маркер у блоці доказу, `font-marker`) | 232 / 0,8 / 0 / 400 (148) |
| `text-hand` (рукописний акцент) | 22 / 1,5 / 0 / 400 |

Назви `text-ui`, `text-small`, `text-title`, `text-page`, `text-proof`, `text-hand` додані до п'яти назв зі скіла storybook (caption, body, lead, heading, display).

### Радіуси

| Роль | Значення |
|---|---|
| `rounded-control` (кнопки, поля) | 0 |
| `rounded-card` (картки) | 0 |
| `rounded-full` (лише мітка-виніс Callout marker і лупа над скріншотом: два кола) | 50% |

### Пропорції картинок

| Роль | Пропорція |
|---|---|
| `aspect-cover` (обкладинка картки) | 8:5 |
| `aspect-screen` (скріншоти робіт) | 16:9 |
| `aspect-wide` (широкі екрани в кейсі) | 21:10 |
| `aspect-phone` (екран телефону) | 9:19,5 |
| `aspect-portrait` (портрет) | 4:5 |

### Відступи

Кроки: 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах). Інших значень у макеті не використовуємо: округлюємо до найближчого кроку.

### Назви в коді

Токени оголошені в блоці `@theme` у [src/app/globals.css](src/app/globals.css), шрифти підключені в [src/app/fonts.ts](src/app/fonts.ts). Стандартні кольори, розміри тексту й радіуси Tailwind скинуті: класи на кшталт `bg-white`, `text-sm`, `text-blue-600` нічого не роблять.

| Група | Змінні в `@theme` | Класи |
|---|---|---|
| Кольори | `--color-canvas`, `--color-surface`, `--color-line`, `--color-accent`, `--color-ink`, `--color-ink-muted`, `--color-danger`, `--color-danger-on-accent`, `--color-ink-muted-dark`, `--color-line-dark` | `bg-canvas`, `text-ink`, `border-line`, `text-danger` тощо |
| Шрифти | `--font-sans`, `--font-mono`, `--font-hand` | `font-sans`, `font-mono`, `font-hand` |
| Розміри тексту | `--text-caption`, `--text-ui`, `--text-small`, `--text-body`, `--text-lead`, `--text-title`, `--text-heading`, `--text-page`, `--text-display`, `--text-proof`, `--text-hand` (кожен з `--line-height`, `--letter-spacing`, `--font-weight`) | `text-caption`, `text-heading` тощо |
| Радіуси | `--radius-control`, `--radius-card`, `--radius-full` | `rounded-control`, `rounded-card`, `rounded-full` |
| Пропорції | `--aspect-cover`, `--aspect-screen`, `--aspect-wide`, `--aspect-phone`, `--aspect-portrait` | `aspect-cover` тощо |
| Лише для сторінок і оболонок сторінки | `--container-page`, `--spacing-section`, `--spacing-section-compact` | `max-w-page`, `py-section`, `py-section-compact` |

- Мітки mono: `text-caption font-mono uppercase`; номер: `text-caption font-mono font-medium`.
- На екрані вужчому за 768 px `title`, `heading`, `page`, `display`, `proof` і обидва секційні відступи самі беруть мобільні значення з макета. Клас у компоненті той самий.
- Колір `white` не використовуємо: текст на кнопці `accent` має клас `text-surface`.
- Проміжні розміри display для вузьких екранів: `text-display-sm` (56 px, від 480 px), `text-display-md` (72 px, від 640 px), `text-display-fluid` (плавно від 44 до 96 px, від 768 px; лише для першого екрана Home). Точка зламу `xs` = 480 px.
- Inter у макеті замінює задуманий Inter Tight. Homemade Apple підключений лише з латиницею (кирилиці в цього шрифту немає).

### Розміри сторінки

| Роль | Значення |
|---|---|
| Ширина контенту | 1440 px (поля 240 px з боків на екрані 1920; на мобільному екран 402, поля 20) |
| Колонка-мітка + текст | 220 + 1196 px |
| Відстань між секціями | 140 px (Home), 112 px (Case study), 72 px на мобільному |

## Компоненти

Кожен компонент лежить у `src/components/<Назва>/`, поруч з історією `<Назва>.stories.tsx` (одна історія з Controls і docs). Дивитись у Storybook: `npm run storybook`, розділ Components.

| Компонент | Файл | Варіанти й стани |
|---|---|---|
| `Button` | `src/components/Button/Button.tsx` | `primary` (на `accent`, текст `surface`, контраст 6,06:1), `secondary` (межа `ink-muted`), `inverse` і `inverse-outline` (для синього фону); розміри `md`, `lg`; `arrow`, `href` (кнопка-посилання), `fullWidthOnMobile`; hover, focus, disabled через `aria-disabled` + пояснення `disabledReason` (`aria-describedby`) |
| `FormField` | `src/components/FormField/FormField.tsx` | текстове поле з підписом над ним; межа `ink-muted`; hover, focus, заповнене, помилка (`danger`, іконка, текст під полем), disabled; `tone="accent"` для синього фону (помилка `danger-on-accent`); `multiline` для textarea |
| `WorkCard` | `src/components/WorkCard/WorkCard.tsx` | клікабельна картка роботи: обкладинка (`aspect-cover`, картинка імпортується з `src/assets`), назва, короткий опис; `rounded-card`; hover (рамка `ink`), focus (контур `ink`) |
| `Navigation` | `src/components/Navigation/Navigation.tsx` | меню сайту; пункт з кодом аркуша (`A-02`): default, hover (`accent`), focus (контур `ink`), активний (підкреслення, `aria-current`); `tone="accent"` для синього фону; нижче 1024 px згортається в кнопку, відкрите меню поверх контенту, закривається Escape |
| `SiteHeader`, `SiteFooter` | `src/components/SiteHeader/`, `src/components/SiteFooter/` | шапка (логотип, `Navigation`, головна кнопка; `tone` `canvas` або `accent`) і футер «Sheet index» |
| `Section`, `PageHead`, `TitleBlock` | `src/components/Section/`, `PageHead/`, `TitleBlock/` | розкладка: секція з полем-міткою (`canvas`, `ink`, `accent`), верх внутрішньої сторінки з креслярською сіткою, штамп аркуша |
| `ProjectShot`, `WorkEntry`, `Figure`, `Photo` | `src/components/ProjectShot/` тощо | скріншот роботи (чорно-білий, колір при наведенні, мітки рішень, розмірні лінії, лупа за мишею, окремий кадр `mobile` для телефона), запис про роботу для сторінки Work, ілюстрація кейсу з підписом, особисте фото |
| `SandTitle`, `MorphCompare`, `ScrollEffects` | `src/components/SandTitle/` тощо | ефекти старого сайту: заголовок із піску (WebGL; суцільний при «зменшити рух»), порівняння каркас → сайт (мишею, свайпом, клавіатурою), поява при прокрутці й колір на телефоні (позначки `data-reveal-group`, `data-still`, `data-draw`, `data-focus`, `data-scroll-colour`) |
| `ProofNumber`, `RowList`, `ProcessSteps`, `PackageCard`, `ConceptNote`, `CalloutMarker`, `TextLink`, `VancouverClock` | `src/components/<Назва>/` | блок доказу, нумеровані рядки, кроки процесу, картка пакета, примітка про концептний проєкт, мітка-виніс, текстове посилання, годинник |
| `ContactForm` | `src/components/ContactForm/ContactForm.tsx` | форма заявки на синьому з станами sending, failed, sent; сервер `src/app/api/contact/route.ts` (потрібна змінна `RESEND_API_KEY`) |

## Правила

- Токени розкладки (`max-w-page`, `py-section`) дозволені лише в оболонках сторінки: `Section`, `PageHead`, `SiteHeader`, `SiteFooter`. В інших компонентах їх немає.
- Технічні розміри ефектів лишаються в коді як є, вони не належать до системи: виліт полотна «піску» (96 px у `SandTitle`), ширина плаваючих блоків (`w-64` у підказці маркера й відкритому меню), крок розмірних ліній. Лупа 64 px, ручка Morph 32 px.
- Токени, додані до макета: `text-display-sm`, `text-display-md`, `text-display-fluid`, `text-marker`, `font-marker`, точка зламу `xs` (480 px). Затверджені як частина системи.

- Тексти й дрібні дизайнерські рішення беремо з попереднього сайту `polina-semak-portfolio` (теки `~/Desktop/Portfolio`, `lib/site.ts`); якщо вони розходяться з Figma, перемагає він. Спільні тексти живуть у `src/lib/site.ts`.
- Креслярська сітка: утиліти `blueprint-grid`, `blueprint-grid-on-accent`, `blueprint-grid-on-ink` у `globals.css` (прозорість токенів-кольорів, не нові кольори).

## Посилання

- План сайту: [`docs/План проєкту сайт-портфоліо.html`](<docs/План проєкту сайт-портфоліо.html>) (тека `docs/` є лише на моєму комп'ютері, в Git вона не потрапляє)
