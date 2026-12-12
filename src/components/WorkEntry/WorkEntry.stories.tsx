import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WorkEntry } from "./WorkEntry";
import cover from "@/assets/images/work-clearpath.jpg";
import coverColour from "@/assets/images/clearpath-home-colour.jpg";

const meta = {
  title: "Components/WorkEntry",
  component: WorkEntry,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Запис про роботу на сторінці Work: скріншот, мітки статусу й ніші, назва, опис, посилання на кейс. На відміну від \`WorkCard\`, без рамки.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`title\` | назва проєкту | немає (обов'язковий) |
| \`kind\` | статус: \`Concept\`, \`Client work\`, \`Client work · Demo, in development\` | немає (обов'язковий) |
| \`niche\` | ніша одним словом | немає (обов'язковий) |
| \`description\` | один-два рядки | немає (обов'язковий) |
| \`image\`, \`colour\` | скріншот і його колірна версія | \`image\` обов'язковий |
| \`href\` | сторінка кейсу; без неї посилання немає | немає |

### Варіанти і стани

Статус \`accent\`, ніша \`ink-muted\`, обидва mono у дужках. Скріншот реагує на hover і focus, як \`ProjectShot\`. Посилання «Read the case study» є лише з \`href\`.

### Токени

Кольори: \`accent\`, \`ink-muted\`, \`ink\`. Текст: \`text-title\`, \`text-body\`, \`text-caption font-mono\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

У сітці робіт у два стовпці. Кожен проєкт має позначку «Concept» або «Client work». Для картки з рамкою є \`WorkCard\`.

### Як брати в код

\`\`\`tsx
<WorkEntry title="Core Logix" kind="Concept" niche="Building materials" description="…" image={img} />
\`\`\`
`,
      },
    },
  },
  argTypes: { image: { control: false }, colour: { control: false }, href: { control: "text" } },
  args: { title: "ClearPath Architecture", kind: "Concept", niche: "Architecture", description: "A concept site for an architecture studio, built as a path to a feasibility study request.", image: cover, colour: coverColour, href: "#" },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
