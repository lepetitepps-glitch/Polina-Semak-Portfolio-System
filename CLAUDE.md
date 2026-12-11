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
| `text-hand` (рукописний акцент) | 22 / 1,5 / 0 / 400 |

Назви `text-ui`, `text-small`, `text-title`, `text-page`, `text-proof`, `text-hand` додані до п'яти назв зі скіла storybook (caption, body, lead, heading, display).

### Радіуси

| Роль | Значення |
|---|---|
| `rounded-control` (кнопки, поля) | 0 |
| `rounded-card` (картки) | 0 |
| `rounded-full` (лише мітка-виніс Callout marker, коло 30 px) | 50% |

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
| Лише для сторінок | `--container-page`, `--spacing-section`, `--spacing-section-compact` | `max-w-page`, `py-section`, `py-section-compact` |

- Мітки mono: `text-caption font-mono uppercase`; номер: `text-caption font-mono font-medium`.
- На екрані вужчому за 768 px `title`, `heading`, `page`, `display`, `proof` і обидва секційні відступи самі беруть мобільні значення з макета. Клас у компоненті той самий.
- Колір `white` не використовуємо: текст на кнопці `accent` має клас `text-surface`.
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
| `Button` | `src/components/Button/Button.tsx` | `primary` (на `accent`, текст `surface`, контраст 6,06:1) і `secondary` (межа `ink-muted`); розміри `md`, `lg`; hover, focus, disabled через `aria-disabled` + пояснення `disabledReason` (`aria-describedby`) |
| `FormField` | `src/components/FormField/FormField.tsx` | текстове поле з підписом над ним; межа `ink-muted`; hover, focus, заповнене, помилка (`danger`, іконка, текст під полем), disabled. Помилки на синьому (`danger-on-accent`) ще немає |
| `WorkCard` | `src/components/WorkCard/WorkCard.tsx` | клікабельна картка роботи: обкладинка (`aspect-cover`, картинка імпортується з `src/assets`), назва, короткий опис; `rounded-card`; hover (рамка `ink`), focus (контур `ink`) |
| `Navigation` | `src/components/Navigation/Navigation.tsx` | меню сайту; пункт: default, hover (`accent`), focus (контур `ink`), активний (підкреслення, `aria-current`); нижче 768 px згортається в кнопку, відкрите меню поверх контенту, закривається Escape |

## Правила

_Заповнимо далі._

## Посилання

- План сайту: [`docs/План проєкту сайт-портфоліо.html`](<docs/План проєкту сайт-портфоліо.html>) (тека `docs/` є лише на моєму комп'ютері, в Git вона не потрапляє)
