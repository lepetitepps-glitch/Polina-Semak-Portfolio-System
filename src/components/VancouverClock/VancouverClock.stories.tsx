import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { VancouverClock } from "./VancouverClock";

const meta = {
  title: "Components/VancouverClock",
  component: VancouverClock,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Тонкий аналоговий годинник без цифр і підпис із реальним часом у Vancouver, WA. На сервері порожній, щоб не віддавати застарілий час.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`timeZone\` | пояс IANA | \`America/Los_Angeles\` |
| \`place\` | місце в підписі | \`Vancouver, WA\` |
| \`tone\` | \`canvas\`, \`accent\` | \`canvas\` |

### Варіанти і стани

- **canvas**: лінії \`ink\`, підпис \`ink-muted\`.
- **accent**: усе \`surface\`.

### Токени

Кольори: \`ink\`, \`ink-muted\`, \`surface\`. Текст: \`text-caption font-mono uppercase\`.

### Коли використовувати

На першому екрані Home й на About. Не для важливої інформації.

### Як брати в код

\`\`\`tsx
<VancouverClock />
<VancouverClock tone="accent" />
\`\`\`
`,
      },
    },
  },
  argTypes: { tone: { control: "select", options: ["canvas", "accent"] } },
  args: { tone: "canvas", place: "Vancouver, WA", timeZone: "America/Los_Angeles" },
  render: (args) => (
    <div className={`p-8 ${args.tone === "accent" ? "bg-accent" : "bg-canvas"}`}>
      <VancouverClock {...args} />
    </div>
  ),
} satisfies Meta<typeof VancouverClock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
