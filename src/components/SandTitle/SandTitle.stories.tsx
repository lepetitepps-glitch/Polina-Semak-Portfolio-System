import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SandTitle } from "./SandTitle";

const meta = {
  title: "Components/SandTitle",
  component: SandTitle,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Заголовок із піску: пориви вітру в випадкових місцях зносять дрібні зерна з країв літер, а потім вони осідають назад. Текст лишається справжнім (виділяється, читається з екрана).

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`children\` | текст заголовка | немає (обов'язковий) |
| \`className\` | розмір і колір тексту (наприклад \`text-display text-surface\`) | порожньо |

### Варіанти і стани

- **живий**: заголовок малює WebGL-полотно, що виходить за літери на 96 px. Колір зерен береться з кольору самого заголовка (токен у класі).
- **без ефекту**: немає WebGL або ввімкнено «зменшити рух», тоді заголовок просто суцільний.
- Ефект зупиняється, коли заголовок поза екраном.

### Токени

Розмір і колір задає \`className\` (\`text-display\`, \`text-surface\` тощо). Власних кольорів немає.

### Коли використовувати

Лише для одного головного заголовка сторінки (Home) на суцільному фоні. Не для кількох заголовків і не для довгих текстів.

### Як брати в код

\`\`\`tsx
<SandTitle className="text-display">Great architecture deserves a website that proves it</SandTitle>
\`\`\`
`,
      },
    },
  },
  args: {
    children: "Great architecture deserves a website that proves it",
    className: "text-display text-surface",
  },
  decorators: [
    (Story) => (
      <div className="bg-accent p-8 md:p-16">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SandTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
