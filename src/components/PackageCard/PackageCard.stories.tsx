import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PackageCard } from "./PackageCard";

const meta = {
  title: "Components/PackageCard",
  component: PackageCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Картка пакета послуг: номер, назва, ціна великим шрифтом і підписані рядки з роздільниками.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`number\` | номер, \`01\` | немає (обов'язковий) |
| \`name\` | назва пакета | немає (обов'язковий) |
| \`price\` | ціна, \`from $2,500\` | немає (обов'язковий) |
| \`rows\` | \`{ label, text }\`: Included, You get, Time, Starts with | немає (обов'язковий) |

### Варіанти і стани

Один вигляд: фон \`surface\`, рамка \`line\`, \`rounded-card\`. Ціна в \`text-heading\`.

### Токени

Кольори: \`surface\`, \`line\`, \`accent\`, \`ink\`, \`ink-muted\`. Текст: \`text-title\`, \`text-heading\`, \`text-small\`, \`text-caption font-mono\`. Радіус: \`rounded-card\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для пакетів послуг у сітці по дві картки. Не клікабельна: дія стоїть окремо в секції.

### Як брати в код

\`\`\`tsx
<PackageCard number="01" name="Landing page" price="from $2,500" rows={[{ label: "Time", text: "From 3 weeks" }]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {},
  args: {
    number: "01",
    name: "Landing page",
    price: "from $2,500",
    rows: [
      { label: "Included", text: "One page, built on a study of your studio and how you win clients." },
      { label: "You get", text: "A refined, fully working website, ready to launch." },
      { label: "Time", text: "From 3 weeks" },
      { label: "Starts with", text: "A conversation about your goals and challenges." },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PackageCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
