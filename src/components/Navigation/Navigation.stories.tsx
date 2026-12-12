import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { code: "A-01", label: "Home", href: "#home", mobileOnly: true },
  { code: "A-02", label: "Work", href: "#works" },
  { code: "A-03", label: "Services", href: "#services" },
  { code: "A-04", label: "About", href: "#about" },
  { code: "A-05", label: "Contact", href: "#contacts" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Меню сайту: пункти для переходу між сторінками. На широкому екрані пункти стоять у рядок, на вузькому меню згортається в кнопку.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`items\` | масив \`{ label, href, code?, mobileOnly? }\`: \`code\` це код аркуша (\`A-02\`), \`mobileOnly\` показує пункт лише в згорнутому меню | немає (обов'язковий) |
| \`activeHref\` | \`href\` активного пункту | немає (жоден не активний) |
| \`extra\` | вміст у кінці згорнутого меню (наприклад, головна кнопка) | немає |
| \`tone\` | \`canvas\`, \`accent\` (на синьому пункти світлі) | \`canvas\` |
| \`className\` | додатковий клас | порожній |

### Варіанти і стани

Пункт меню:

- **default**: текст \`ink\`, шрифт \`text-ui\`.
- **hover**: текст стає \`accent\`.
- **focus** (Tab): контур \`ink\` завтовшки 2 px з відступом, контраст до \`canvas\` не менше 3:1.
- **активний**: підкреслення (не лише колір), \`aria-current="page"\`. Перемикається через \`activeHref\` у Controls.

Вузький екран (менше 1024 px, перевіряється через Viewport у тулбарі Storybook):

- меню згорнуте в кнопку «Меню» (\`secondary\` кнопка, \`aria-expanded\`, \`aria-controls\`);
- відкрите меню лежить поверх контенту (фон \`surface\`, рамка \`line\`) і не зсуває сторінку вниз;
- закривається клавішею Escape (фокус вертається на кнопку), повторним натиском кнопки або вибором пункту.

### Токени

Кольори: \`ink\`, \`accent\`, \`surface\`, \`line\`. Текст: \`text-ui\`, \`font-sans\`. Радіус: \`rounded-card\`. Відступи: кроки 8, 12, 16, 24, 32 px. Містить компонент Button.

### Коли використовувати

Один раз у шапці сайту для основних розділів. Не більше п'яти-шести пунктів. Не використовуйте для дій (для них кнопка) і не ставте дві навігації з однаковим призначенням на сторінці.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation/Navigation";

<Navigation
  items={[
    { code: "A-02", label: "Work", href: "/work" },
    { code: "A-05", label: "Contact", href: "/contact" },
  ]}
  activeHref="/work"
/>
\`\`\`
`,
      },
    },
  },
  args: { items, activeHref: "#works", tone: "canvas" },
  argTypes: {
    activeHref: {
      control: "select",
      options: items.map((item) => item.href),
    },
    items: { control: false },
    tone: { control: "select", options: ["canvas", "accent"] },
  },
  decorators: [
    (Story, context) => (
      <div className={`p-6 ${context.args.tone === "accent" ? "bg-accent" : "bg-canvas"}`}>
        <Story />
        <p className="mt-6 text-body font-sans text-ink">
          Контент сторінки. Відкрите меню на вузькому екрані лежить поверх нього
          й не зсуває цей текст вниз.
        </p>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
