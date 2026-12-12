import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteFooter } from "./SiteFooter";

const meta = {
  title: "Components/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Футер сайту: ім'я, індекс аркушів (посилання на сторінки), місце й рік.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`name\` | ім'я в логотипі | немає (обов'язковий) |
| \`items\` | \`{ code, label, href }\` | немає (обов'язковий) |
| \`place\`, \`year\` | місце й рік | немає (обов'язкові) |

### Варіанти і стани

Пункт індексу: hover \`accent\`, focus (Tab) контур \`ink\`. На вузькому екрані блоки йдуть колонкою.

### Токени

Кольори: \`canvas\`, \`ink\`, \`accent\`, \`ink-muted\`, \`line\`. Текст: \`text-ui\`, \`text-caption font-mono\`. Розкладка: \`max-w-page\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Один раз унизу кожної сторінки (у layout).

### Як брати в код

\`\`\`tsx
<SiteFooter name="Polina Semak" items={nav} place="Vancouver, WA" year="2027" />
\`\`\`
`,
      },
    },
  },
  argTypes: {},
  args: {
    name: "Polina Semak",
    items: [
      { code: "A-01", label: "Home", href: "#" },
      { code: "A-02", label: "Work", href: "#" },
      { code: "A-03", label: "Services", href: "#" },
      { code: "A-04", label: "About", href: "#" },
      { code: "A-05", label: "Contact", href: "#" },
    ],
    place: "Vancouver, WA",
    year: "2027",
  },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
