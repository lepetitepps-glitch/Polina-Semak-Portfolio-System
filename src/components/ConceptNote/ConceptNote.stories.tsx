import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ConceptNote } from "./ConceptNote";

const meta = {
  title: "Components/ConceptNote",
  component: ConceptNote,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Примітка в рамці \`accent\`: чесне пояснення, що проєкт концептний і цифри в ньому вигадані.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`label\` | мітка в дужках | \`Note\` |
| \`children\` | текст примітки | немає (обов'язковий) |

### Варіанти і стани

Один вигляд: рамка \`accent\`, мітка mono \`accent\`, текст \`text-body\`.

### Токени

Кольори: \`accent\`, \`ink\`. Текст: \`text-body\`, \`text-caption font-mono\`. Радіус: \`rounded-card\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

На кейсах концептних проєктів: цифри й відгуки в них належать вигаданому клієнту, а не Polina.

### Як брати в код

\`\`\`tsx
<ConceptNote>This is a concept project. The numbers belong to the fictional client.</ConceptNote>
\`\`\`
`,
      },
    },
  },
  argTypes: {},
  args: { label: "Note", children: "This is a concept project. The numbers in the design (98%, $15k, 200+ permits) and the owner review belong to the fictional client ClearPath, not to real results." },
} satisfies Meta<typeof ConceptNote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
