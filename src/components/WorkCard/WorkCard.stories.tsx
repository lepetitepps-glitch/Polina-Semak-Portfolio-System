import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WorkCard } from "./WorkCard";
import cover from "@/assets/work-cover-example.svg";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Картка роботи для списку проєктів: обкладинка, назва, короткий опис. Уся картка — одне посилання на сторінку кейсу.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`title\` | назва роботи | немає (обов'язковий) |
| \`description\` | короткий опис | немає (обов'язковий) |
| \`href\` | адреса кейсу | немає (обов'язковий) |
| \`image\` | обкладинка, імпортована з \`src/assets\` | немає (обов'язковий) |
| \`imageAlt\` | опис обкладинки для читача екрана | порожній (картинка прикраса) |

### Варіанти і стани

Варіантів немає, одна картка. Стани:

- **default**: фон \`surface\`, рамка \`line\`, кути \`rounded-card\`. Обкладинка з пропорцією \`aspect-cover\`.
- **hover**: рамка стає \`ink\`.
- **focus** (Tab): контур \`ink\` завтовшки 2 px з відступом, контраст до \`canvas\` не менше 3:1.

Назва в \`text-title\` кольором \`ink\`, опис у \`text-small\` кольором \`ink-muted\` (контраст до \`surface\` не менше 4,5:1).

### Токени

Кольори: \`surface\`, \`line\`, \`ink\`, \`ink-muted\`. Текст: \`text-title\`, \`text-small\`, \`font-sans\`. Радіус: \`rounded-card\`. Пропорція: \`aspect-cover\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

У списку робіт на головній і на сторінці «Роботи». Одна картка веде на один кейс. Не використовуйте для дій на сторінці (для них є кнопка) і не вкладайте в картку інші посилання чи кнопки.

### Як брати в код

Картинку кладіть у \`src/assets\` і імпортуйте, не з \`public\`.

\`\`\`tsx
import { WorkCard } from "@/components/WorkCard/WorkCard";
import cover from "@/assets/my-project.jpg";

<WorkCard
  title="Назва проєкту"
  description="Один-два речення про роботу."
  href="/works/my-project"
  image={cover}
/>
\`\`\`
`,
      },
    },
  },
  args: {
    title: "Редизайн особистого кабінету",
    description: "Спростила шлях користувача від входу до першої дії та зібрала єдину систему компонентів.",
    href: "#",
    image: cover,
    imageAlt: "",
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    href: { control: "text" },
    imageAlt: { control: "text" },
    image: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
