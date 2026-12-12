import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MorphCompare } from "./MorphCompare";
import site from "@/assets/images/hero-site.jpg";
import siteMobile from "@/assets/images/hero-site-mobile.jpg";
import wireMain from "@/assets/images/wireframe-main.png";
import wireNav from "@/assets/images/wireframe-nav.png";

const meta = {
  title: "Components/MorphCompare",
  component: MorphCompare,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Один перший екран у двох етапах: каркас і готовий сайт. Показує, що робота «Як я працюю» дає на виході.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`wireframeTop\`, \`wireframeMain\` | дві частини каркаса з \`src/assets\` | немає (обов'язкові) |
| \`site\` | готовий екран | немає (обов'язковий) |
| \`siteMobile\` | кадр готового екрана для телефона | немає |
| \`alt\` | опис для читача екрана | немає (обов'язковий) |
| \`labels\` | підписи двох етапів | \`A · Wireframe\`, \`B · Site\` |
| \`note\` | рукописна примітка (лише комп'ютер) | \`wireframe → site\` |

### Варіанти і стани

- **комп'ютер**: лінію тягнуть мишею; підказка «(Move across)» зникає при наведенні.
- **телефон**: зміна відбувається посеред прокрутки, поки палець не візьме лінію («(Swipe across)»).
- **клавіатура**: невидимий повзунок поверх кадру, фокус показує контур \`accent\`.
- **«зменшити рух»**: етапи просто ділять кадр навпіл.

### Токени

\`accent\` (лінія, ручка, активний підпис), \`surface\` (підказка, межа ручки), \`canvas\`, \`ink-muted\`, \`text-caption font-mono\`, \`text-hand font-hand\`. Стилі лежать у \`MorphCompare.css\`, лише змінні \`@theme\`.

### Коли використовувати

Один раз на сторінці, під кроками процесу. Не для порівняння довільних картинок: каркас і сайт мають бути одного екрана.

### Як брати в код

\`\`\`tsx
<MorphCompare wireframeTop={nav} wireframeMain={main} site={site} siteMobile={mobile} alt="…" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    wireframeTop: { control: false },
    wireframeMain: { control: false },
    site: { control: false },
    siteMobile: { control: false },
  },
  args: {
    wireframeTop: wireNav,
    wireframeMain: wireMain,
    site,
    siteMobile,
    alt: "ClearPath Architecture concept: the first screen as a wireframe and as a finished design",
    labels: ["A · Wireframe", "B · Site"],
    note: "wireframe → site",
  },
} satisfies Meta<typeof MorphCompare>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
