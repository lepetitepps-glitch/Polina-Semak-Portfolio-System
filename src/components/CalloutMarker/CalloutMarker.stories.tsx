import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CalloutMarker } from "./CalloutMarker";

const meta = {
  title: "Components/CalloutMarker",
  component: CalloutMarker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Мітка-виніс: коло з номером. Разом із лупою (\`ProjectShot\`) єдине місце, де вживається \`rounded-full\`.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`number\` | номер рішення | немає (обов'язковий) |
| \`className\`, \`style\` | позиція на скріншоті | немає |

### Варіанти і стани

Одна мітка: заливка \`accent\`, межа й цифра \`surface\`, текст \`text-caption font-mono\`. Мітка декоративна (\`aria-hidden\`): пояснення дає текст поруч або підказка в \`ProjectShot\`.

### Токени

Кольори: \`accent\`, \`surface\`. Радіус: \`rounded-full\`. Текст: \`text-caption\`, \`font-mono\`.

### Коли використовувати

Щоб пов'язати рішення в списку з місцем на скріншоті. Не для навігації й не як кнопку.

### Як брати в код

\`\`\`tsx
<CalloutMarker number={1} />
\`\`\`
`,
      },
    },
  },
  argTypes: { number: { control: "number" } },
  args: { number: 1 },
} satisfies Meta<typeof CalloutMarker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
