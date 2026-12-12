import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProofNumber } from "./ProofNumber";

const meta = {
  title: "Components/ProofNumber",
  component: ProofNumber,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Блок доказу: велике число, написане маркером трохи вгору (синім, \`font-marker\`), і пояснення праворуч над синьою лінією. Число «пишеться», коли з'являється в кадрі.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`value\` | число, \`~20%\` | немає (обов'язковий) |
| \`title\` | що це означає | немає (обов'язковий) |
| \`note\` | рядок-мітка mono в дужках | немає |

### Варіанти і стани

Один вигляд. Число в \`text-marker font-marker\` (на мобільному 148 px), колір \`accent\`, нахил вгору.

### Токени

Кольори: \`accent\`, \`canvas\` (обводка), \`ink-muted\`. Текст: \`text-marker\`, \`text-title\`, \`text-caption font-mono\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для одного справжнього доказу. Не показуйте вигадані цифри як справжні: для концептних проєктів є \`ConceptNote\`.

### Як брати в код

\`\`\`tsx
<ProofNumber value="~20%" title="more inquiries reported by Tustan Locksmith" />
\`\`\`
`,
      },
    },
  },
  argTypes: {},
  args: { value: "~20%", title: "more inquiries reported by Tustan Locksmith after my redesign", note: "Client work · service company · inquiries through the website form" },
} satisfies Meta<typeof ProofNumber>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
