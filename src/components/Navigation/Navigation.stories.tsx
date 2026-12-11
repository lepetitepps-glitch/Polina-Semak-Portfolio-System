import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "Головна", href: "#home" },
  { label: "Роботи", href: "#works" },
  { label: "Про мене", href: "#about" },
  { label: "Контакти", href: "#contacts" },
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
| \`items\` | масив \`{ label, href }\` | немає (обов'язковий) |
| \`activeHref\` | \`href\` активного пункту | немає (жоден не активний) |
| \`className\` | додатковий клас | порожній |

### Варіанти і стани

Пункт меню:

- **default**: текст \`ink\`, шрифт \`text-ui\`.
- **hover**: текст стає \`accent\`.
- **focus** (Tab): контур \`ink\` завтовшки 2 px з відступом, контраст до \`canvas\` не менше 3:1.
- **активний**: підкреслення (не лише колір), \`aria-current="page"\`. Перемикається через \`activeHref\` у Controls.

Вузький екран (менше 768 px, перевіряється через Viewport у тулбарі Storybook):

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
    { label: "Роботи", href: "/works" },
    { label: "Контакти", href: "/contacts" },
  ]}
  activeHref="/works"
/>
\`\`\`
`,
      },
    },
  },
  args: { items, activeHref: "#works" },
  argTypes: {
    activeHref: {
      control: "select",
      options: items.map((item) => item.href),
    },
    items: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-6">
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
