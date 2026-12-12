import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RowList } from "./RowList";

const meta = {
  title: "Components/RowList",
  component: RowList,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Нумеровані рядки, розділені лініями: спостереження, аудиторія, варіанти редизайну, ціни.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`items\` | \`{ title, text }\` | немає (обов'язковий) |
| \`tone\` | \`canvas\`, \`ink\` | \`canvas\` |
| \`numbered\` | номери 01, 02… | \`true\` |
| \`aside\` | \`description\` або \`value\` (значення вправо, великим) | \`description\` |

### Варіанти і стани

- **canvas**: лінії \`line\`, номер \`accent\`.
- **ink**: лінії \`line-dark\`, текст і номер \`surface\`.
- **aside=value**: праворуч \`text-title\`, вирівняне вправо: для цін.

### Токени

Кольори: \`ink\`, \`surface\`, \`line\`, \`line-dark\`, \`accent\`. Текст: \`text-title\`, \`text-small\`, \`text-caption font-mono\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для списків із назвою й описом. Для карток із кількома полями є \`PackageCard\`.

### Як брати в код

\`\`\`tsx
<RowList items={[{ title: "No clear path", text: "…" }]} tone="ink" />
\`\`\`
`,
      },
    },
  },
  argTypes: { tone: { control: "select", options: ["canvas", "ink"] }, numbered: { control: "boolean" }, aside: { control: "select", options: ["description", "value"] } },
  args: {
    tone: "canvas",
    numbered: true,
    aside: "description",
    items: [
      { title: "Text without hierarchy", text: "Long, plain-looking text that only very motivated visitors will read to the end." },
      { title: "No clear path", text: "Projects run together without separate blocks, so it is easy to get lost on the site." },
      { title: "Weak mobile version", text: "The site is not adapted well for a phone." },
    ],
  },
  render: (args) => (
    <div className={`p-8 ${args.tone === "ink" ? "bg-ink" : "bg-canvas"}`}>
      <RowList {...args} />
    </div>
  ),
} satisfies Meta<typeof RowList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
