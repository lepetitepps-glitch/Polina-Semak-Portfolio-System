import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Photo } from "./Photo";
import photo from "@/assets/photos/gallery.jpg";

const meta = {
  title: "Components/Photo",
  component: Photo,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Особисте фото: чорно-біле, колір повертається при наведенні. Підпис mono під ним.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`src\` | фото з \`src/assets/photos\` | немає (обов'язковий) |
| \`alt\` | опис фото | немає (обов'язковий) |
| \`caption\` | підпис без дужок | немає |
| \`priority\` | завантажити першим (фото над згином) | \`false\` |

### Варіанти і стани

Пропорція \`aspect-portrait\`, рамка \`line\`. Hover: з'являється колір.

### Токени

Кольори: \`surface\`, \`line\`, \`ink-muted\`. Пропорція: \`aspect-portrait\`. Текст: \`text-caption font-mono uppercase\`.

### Коли використовувати

Для фото Polina й будівель. Для скріншотів проєктів є \`ProjectShot\`.

### Як брати в код

\`\`\`tsx
<Photo src={gallery} alt="…" caption="Vancouver, WA · home" />
\`\`\`
`,
      },
    },
  },
  argTypes: { src: { control: false } },
  args: { src: photo, alt: "Polina Semak in a New York gallery, between two abstract paintings", caption: "New York · gallery" },
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Photo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
