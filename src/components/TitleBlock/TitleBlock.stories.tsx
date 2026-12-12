import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TitleBlock } from "./TitleBlock";

const meta = {
  title: "Components/TitleBlock",
  component: TitleBlock,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Штамп креслярського аркуша, що закриває секцію: номер аркуша, масштаб, автор, ревізія. Декоративний (\`aria-hidden\`).

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`sheet\` | номер аркуша, \`A-02 · 01/02\` | немає (обов'язковий) |
| \`scale\` | масштаб | \`1:1\` |
| \`author\` | хто «накреслив» | \`P. Semak\` |
| \`rev\` | рік ревізії | \`2027\` |
| \`tone\` | \`canvas\`, \`ink\`, \`accent\` | \`canvas\` |

### Варіанти і стани

- **canvas**: межа й роздільники \`accent\`, текст \`ink\`.
- **ink** і **accent**: межа й текст \`surface\`.

### Токени

Кольори: \`accent\`, \`ink\`, \`surface\`. Текст: \`text-caption font-mono uppercase\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

В кінці кожної секції сторінки (його додає \`Section\`, якщо вказано \`sheet\`) і в кінці верху сторінки (\`PageHead\`). Не для важливої інформації: його читач екрана пропускає.

### Як брати в код

\`\`\`tsx
<TitleBlock sheet="A-02 · 01/02" />
<TitleBlock sheet="A-01 · 09/09" tone="accent" />
\`\`\`
`,
      },
    },
  },
  argTypes: { tone: { control: "select", options: ["canvas", "ink", "accent"] } },
  args: { sheet: "A-02 · 01/02", scale: "1:1", author: "P. Semak", rev: "2027", tone: "canvas" },
  render: (args) => (
    <div className={`w-full p-8 ${args.tone === "ink" ? "bg-ink" : args.tone === "accent" ? "bg-accent" : "bg-canvas"}`}>
      <TitleBlock {...args} />
    </div>
  ),
} satisfies Meta<typeof TitleBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
