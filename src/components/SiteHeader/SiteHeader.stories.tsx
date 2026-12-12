import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteHeader } from "./SiteHeader";

const meta = {
  title: "Components/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Шапка сайту: логотип, меню (\`Navigation\`), головна кнопка. На вузькому екрані (менше 768 px, Viewport у тулбарі Storybook) меню згортається в кнопку, а головна кнопка переїжджає в нього.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`name\` | ім'я в логотипі | немає (обов'язковий) |
| \`items\` | пункти меню з кодами аркушів | немає (обов'язковий) |
| \`activeHref\` | активний пункт | немає |
| \`ctaLabel\`, \`ctaHref\` | головна кнопка: текст і адреса (\`#rfi\` або \`/contact#rfi\`) | немає (обов'язкові) |
| \`tone\` | \`canvas\`, \`accent\` | \`canvas\` |

### Варіанти і стани

- **canvas**: світла шапка з лінією \`line\` знизу, кнопка \`primary\`.
- **accent**: синя шапка над першим екраном Home, пункти й логотип \`surface\`, кнопка \`inverse\`.

### Токени

Кольори: \`canvas\`, \`accent\`, \`surface\`, \`ink\`, \`line\`. Текст: \`text-ui\`. Розкладка: \`max-w-page\`. Складається з \`Navigation\` і \`Button\`.

### Коли використовувати

Один раз угорі кожної сторінки (у layout). Головна кнопка завжди веде до форми.

### Як брати в код

\`\`\`tsx
<SiteHeader name="Polina Semak" items={nav} ctaLabel="Let’s talk" ctaHref="#rfi" />
\`\`\`
`,
      },
    },
  },
  argTypes: { tone: { control: "select", options: ["canvas", "accent"] } },
  args: {
    name: "Polina Semak",
    items: [
      { code: "A-02", label: "Work", href: "#work" },
      { code: "A-03", label: "Services", href: "#services" },
      { code: "A-04", label: "About", href: "#about" },
      { code: "A-05", label: "Contact", href: "#contact" },
    ],
    activeHref: "#work",
    ctaLabel: "Let’s talk about your website",
    ctaHref: "#rfi",
    tone: "canvas",
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
