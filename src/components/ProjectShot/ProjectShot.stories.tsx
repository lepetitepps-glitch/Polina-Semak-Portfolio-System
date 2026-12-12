import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProjectShot } from "./ProjectShot";
import shot from "@/assets/images/clearpath-home.jpg";
import shotColour from "@/assets/images/clearpath-home-colour.jpg";
import shotMobile from "@/assets/images/case-fig5-colour.png";

const meta = {
  title: "Components/ProjectShot",
  component: ProjectShot,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Скріншот роботи: чорно-білий із зерном, колір повертається при наведенні чи фокусі (Tab). Мітки рішень з'являються разом із кольором; кожна показує своє рішення. Над скріншотом і праворуч можуть стояти розмірні лінії.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`image\` | чорно-білий скріншот з \`src/assets\` | немає (обов'язковий) |
| \`colour\` | той самий екран у кольорі | немає |
| \`mobile\` | окремий кадр для телефона (нижче 768 px): замість десктопного, чорно-білий, колір повертається, коли екран проходить середину | немає |
| \`loupe\` | лупа за мишею над кольоровим скріншотом (лише комп'ютер із мишею, від 768 px, без «зменшити рух») | \`true\` |
| \`alt\` | опис екрана | немає (обов'язковий) |
| \`markers\` | \`{ x, y, note }\`: положення в % і рішення | немає |
| \`dimensionTop\` | підпис верхньої розмірної лінії (від 768 px) | немає |
| \`dimensionSide\` | підпис бічної лінії (від 1280 px) | немає |
| \`focusable\` | чи можна сфокусувати Tab | \`true\` |

### Варіанти і стани

- **default**: чорно-біле зображення в рамці \`line\`, фон \`surface\`.
- **hover / focus**: плавно з'являється кольорове зображення й мітки \`1–4\`. Мітка при наведенні показує підказку з рішенням. Focus: контур \`ink\`.
- **loupe**: коло \`accent\` (64 px) йде за мишею й трохи збільшує деталі. На телефоні й при «зменшити рух» його немає.
- **телефон** (< 768 px): якщо є \`mobile\`, замість десктопного кадру показується він.
- Без \`colour\` і \`markers\` скріншот не фокусується.

### Токени

Кольори: \`surface\`, \`line\`, \`ink\`, \`accent\`, \`ink-muted\`. Текст: \`text-small\`, \`text-caption font-mono\`. Мітки: \`CalloutMarker\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для скріншотів проєктів (Home, Work, кейс). Не для особистих фото: для них є \`Photo\`.

### Як брати в код

\`\`\`tsx
import shot from "@/assets/images/clearpath-home.jpg";
import colour from "@/assets/images/clearpath-home-colour.jpg";

<ProjectShot image={shot} colour={colour} alt="…" markers={[{ x: 20, y: 80, note: "…" }]} dimensionTop="1920" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    colour: { control: false },
    image: { control: false },
    mobile: { control: false },
    loupe: { control: "boolean" },
  },
  args: { image: shot, colour: shotColour, mobile: shotMobile, loupe: true, alt: "First screen of the ClearPath Architecture concept website", dimensionTop: "1920", markers: [{ x: 19.9, y: 80.5, note: "CTA above the fold: “see feasibility today”" }, { x: 7.9, y: 44, note: "One promise in the headline" }], focusable: true },
  decorators: [
    (Story) => (
      <div className="w-full max-w-4xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProjectShot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
