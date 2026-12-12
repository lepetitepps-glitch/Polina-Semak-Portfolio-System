import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProcessSteps } from "./ProcessSteps";

const meta = {
  title: "Components/ProcessSteps",
  component: ProcessSteps,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Кроки процесу в рядок із синіми лініями. Над кроками підписи фаз. На вузькому екрані кроки стають колонкою.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`steps\` | \`{ title, text }\` | немає (обов'язковий) |
| \`firstPhaseCount\` | скільки перших кроків у першій фазі | \`4\` |
| \`phases\` | підписи двох фаз | \`Design and concept\`, \`Website\` |

### Варіанти і стани

Один вигляд. Номер \`accent\`, назва \`text-title\`, текст \`text-small\`.

### Токени

Кольори: \`accent\`, \`ink\`, \`ink-muted\`, \`line\`. Текст: \`text-title\`, \`text-small\`, \`text-caption font-mono\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для послідовності кроків (Home і Services). Для списку без порядку є \`RowList\`.

### Як брати в код

\`\`\`tsx
<ProcessSteps steps={processSteps} />
\`\`\`
`,
      },
    },
  },
  argTypes: { firstPhaseCount: { control: { type: "number", min: 1, max: 5 } } },
  args: {
    firstPhaseCount: 4,
    steps: [
      { title: "Conversation", text: "I listen and ask about your main task, pains and goals." },
      { title: "Analysis", text: "First presentation: work structure, competitor and client analysis." },
      { title: "Structure", text: "We discuss the site structure together after your feedback." },
      { title: "Design", text: "First full draft, then revisions." },
      { title: "Website", text: "I move the design to a live website, we make revisions and launch." },
    ],
  },
} satisfies Meta<typeof ProcessSteps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
