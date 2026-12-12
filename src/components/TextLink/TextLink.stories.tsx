import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Текстове посилання зі стрілкою: «Read the case study →», «← Back to Work».

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`href\` | сторінка або якір (\`#cases\`) | немає (обов'язковий) |
| \`back\` | стрілка ліворуч замість праворуч | \`false\` |
| \`tone\` | \`canvas\`, \`accent\` | \`canvas\` |

### Варіанти і стани

- **canvas**: текст \`accent\` з підкресленням. Hover: \`ink\`. Focus (Tab): контур \`ink\`.
- **accent** (на синьому): текст \`surface\`. Hover: підкреслення зникає. Focus: контур \`surface\`.

### Токени

Кольори: \`accent\`, \`ink\`, \`surface\`. Текст: \`text-ui\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для переходу між сторінками й до секцій. Для дії (надіслати, відкрити форму) є \`Button\`.

### Як брати в код

\`\`\`tsx
<TextLink href="/work/clearpath">Read the case study</TextLink>
<TextLink href="/work" back>Back to Work</TextLink>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    tone: { control: "select", options: ["canvas", "accent"] },
    back: { control: "boolean" },
  },
  args: { href: "#", children: "Read the case study", back: false, tone: "canvas" },
  render: (args) => (
    <div className={`p-8 ${args.tone === "accent" ? "bg-accent" : "bg-canvas"}`}>
      <TextLink {...args} />
    </div>
  ),
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
