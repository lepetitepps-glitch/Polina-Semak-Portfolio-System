import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Figure } from "./Figure";

const meta = {
  title: "Components/Figure",
  component: Figure,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Ілюстрація кейсу з підписом: мітка «Fig. 01» і пояснення під скріншотом (що змінилось і чому).

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`number\` | номер: \`1\` дає \`Fig. 01\` | немає (обов'язковий) |
| \`caption\` | підпис | немає (обов'язковий) |
| \`children\` | скріншот (\`ProjectShot\`) | немає (обов'язковий) |

### Варіанти і стани

Один вигляд. Мітка \`accent\` mono, підпис \`text-small\`.

### Токени

Кольори: \`accent\`, \`ink\`. Текст: \`text-small\`, \`text-caption font-mono\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

У блоці «How it looks» кейсу: один скріншот, один підпис.

### Як брати в код

\`\`\`tsx
<Figure number={2} caption="Who we serve: …"><ProjectShot image={fig2} alt="…" /></Figure>
\`\`\`
`,
      },
    },
  },
  argTypes: { number: { control: "number" }, children: { control: false } },
  args: {
    number: 2,
    caption: "Who we serve: homeowners, developers and businesses, each on its own row.",
    children: <div className="aspect-screen w-full border border-line bg-surface" />,
  },
} satisfies Meta<typeof Figure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
