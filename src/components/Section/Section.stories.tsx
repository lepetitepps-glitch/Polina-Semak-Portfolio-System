import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "./Section";

const meta = {
  title: "Components/Section",
  component: Section,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Секція сторінки: ліворуч поле з номером і міткою, праворуч контент, внизу штамп. На вузькому екрані поле лягає над контентом.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`number\` | номер у полі (\`02\`) | немає |
| \`label\` | мітка, пишеться в дужках | немає |
| \`sheet\` | номер аркуша для штампа; без нього штампа немає | немає |
| \`tone\` | \`canvas\`, \`ink\`, \`accent\` | \`canvas\` |
| \`id\` | якір для посилань (\`cases\` → \`#cases\`) | немає |

### Варіанти і стани

- **canvas**: фон \`canvas\`, мітка \`ink-muted\`, номер \`accent\`, верхня лінія \`line\`.
- **ink** (темна): фон \`ink\`, лінії \`line-dark\`, мітка \`ink-muted-dark\`, сітка \`surface\` 6%.
- **accent** (синя): фон \`accent\`, текст \`surface\`, сітка \`surface\` 12%. На сайті одна така секція (заявка) і синій перший екран Home.

### Токени

Кольори: \`canvas\`, \`ink\`, \`accent\`, \`surface\`, \`line\`, \`line-dark\`, \`ink-muted\`, \`ink-muted-dark\`. Розкладка: \`max-w-page\`, \`py-section\` (72 px на мобільному). Текст: \`text-caption font-mono\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для кожного блоку сторінки. Один заголовок на секцію. Для верху внутрішньої сторінки є \`PageHead\`.

### Як брати в код

\`\`\`tsx
<Section number="02" label="Projects" sheet="A-02 · 02/02">
  <h2 className="text-heading">Title</h2>
</Section>
\`\`\`
`,
      },
    },
  },
  argTypes: { tone: { control: "select", options: ["canvas", "ink", "accent"] } },
  args: { number: "02", label: "Projects", sheet: "A-02 · 02/02", tone: "canvas", children: <h2 className="text-heading">What I offer</h2> },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
