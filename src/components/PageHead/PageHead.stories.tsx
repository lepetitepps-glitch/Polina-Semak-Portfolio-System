import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PageHead } from "./PageHead";

const meta = {
  title: "Components/PageHead",
  component: PageHead,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Верх внутрішньої сторінки: код і мітка, великий заголовок, вступ, штамп. Тло: креслярська сітка.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`code\` | код аркуша, \`A-02\` | немає (обов'язковий) |
| \`caption\` | мітка в дужках | немає (обов'язковий) |
| \`title\` | заголовок (h1) | немає (обов'язковий) |
| \`intro\` | вступний рядок | немає (обов'язковий) |
| \`total\` | скільки аркушів, \`02\` дає \`A-02 · 01/02\` | немає (обов'язковий) |
| \`media\` | фото праворуч | немає |

### Варіанти і стани

Один вигляд. Заголовок у \`text-page\` (на мобільному 40 px), вступ у \`text-lead\`.

### Токени

Кольори: \`canvas\`, \`ink\`, \`accent\`, \`ink-muted\`. Текст: \`text-page\`, \`text-lead\`, \`text-caption\`. Розкладка: \`max-w-page\`, \`py-section\`. Сітка: утиліта \`blueprint-grid\`.

### Коли використовувати

Один раз угорі кожної внутрішньої сторінки (Work, Services, About, Contact). На Home свій перший екран.

### Як брати в код

\`\`\`tsx
<PageHead code="A-02" caption="Work · 4 projects" title="Work" intro="…" total="02" />
\`\`\`
`,
      },
    },
  },
  argTypes: {},
  args: { code: "A-02", caption: "Work · 4 projects", title: "Work", intro: "Websites and one web app. Each project is marked as a concept or as client work.", total: "02" },
} satisfies Meta<typeof PageHead>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
