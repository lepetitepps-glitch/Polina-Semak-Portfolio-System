import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScrollEffects } from "./ScrollEffects";

const meta = {
  title: "Components/ScrollEffects",
  component: ScrollEffects,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Невидимий компонент: вмикає тихі ефекти прокрутки для всієї сторінки. Ставиться один раз у \`layout\`, нічого не малює. Працює за позначками (data-атрибутами) на елементах. Живий приклад: сайт (Home); у Storybook показано лише опис.

### Позначки

| Позначка | Що робить |
|---|---|
| \`data-reveal-group\` на батьку | діти «збираються з піску», коли вперше потрапляють у кадр |
| \`data-still\` | елемент (кнопка, форма) ніколи не чекає |
| \`data-draw\` | рукописний підпис пишеться, коли його проскролили |
| \`data-write="load"\` | підпис пишеться одразу при завантаженні |
| \`data-focus\` | картинка, яку проминули, трохи відступає (прозорість) |
| \`data-scroll-colour\` | на телефоні чорно-біла картинка стає кольоровою, поки в середині екрана (\`data-lit\`) |

### Варіанти і стани

- Блоки нижче екрана чекають і збираються; блоки, які проминули стрибком (якір \`#rfi\`), показуються одразу.
- «Зменшити рух» (prefers-reduced-motion): усе статично, нічого не ховається.
- Друк: усе видиме.

### Токени

Кольорів немає. Ключкадри \`assemble\` і \`write\` лежать у \`globals.css\`; тінь виділення мітки береться з \`accent\`.

### Коли використовувати

Для всього сайту, один раз. Не вішай \`data-reveal-group\` на форму й кнопки: їм потрібен \`data-still\`.

### Як брати в код

\`\`\`tsx
// layout.tsx, після вмісту
<ScrollEffects />

// в секції
<div data-reveal-group> … </div>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof ScrollEffects>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
