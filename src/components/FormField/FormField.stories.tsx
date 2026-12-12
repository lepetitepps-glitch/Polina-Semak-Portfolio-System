import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Текстове поле з підписом для форм: ім'я, пошта, повідомлення. Підпис завжди над полем.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`label\` | текст підпису (обов'язковий) | немає |
| \`defaultValue\` | початкове значення поля | порожньо |
| \`placeholder\` | підказка в порожньому полі | немає |
| \`error\` | \`true\`, \`false\` | \`false\` |
| \`errorText\` | текст помилки під полем | немає |
| \`tone\` | \`canvas\`, \`accent\` (синє) | \`canvas\` |
| \`multiline\` | багаторядкове поле | \`false\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |

Решта атрибутів \`<input>\` (\`name\`, \`type\`, \`required\`, \`onChange\`) передаються як є.

### Варіанти і стани

- **default**: фон \`surface\`, межа \`ink-muted\` (контраст до \`canvas\` не менше 3:1; \`line\` для меж полів не підходить).
- **hover**: межа стає \`ink\`.
- **focus** (Tab або клік): контур \`ink\` завтовшки 2 px з відступом.
- **заповнене**: текст \`ink\`; перемикається через \`defaultValue\` у Controls.
- **error**: межа й текст помилки \`danger\`, іконка перед текстом, \`aria-invalid\`, текст помилки зв'язаний із полем через \`aria-describedby\`. Помилка не покладається лише на колір: є іконка й текст.
- **tone=accent** (на синьому): прозоре поле, межа й текст \`surface\`, підпис mono. Помилка: \`danger-on-accent\`. Hover: легка заливка \`surface\`. Focus: контур \`surface\`.
- **disabled**: фон \`canvas\`, межа \`line\`, текст \`ink-muted\`, курсор заборони; поле недоступне для вводу й фокусу. Помилка у вимкненому полі не показується.

### Токени

Кольори: \`surface\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`line\`, \`danger\`, \`danger-on-accent\`. Текст: \`text-ui\` (підпис), \`text-small\` (значення й помилка), \`font-sans\`. Радіус: \`rounded-control\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для короткого тексту в одному рядку: ім'я, пошта, тема. Підпис пишіть завжди, підказку (placeholder) не використовуйте замість підпису. Помилку показуйте після спроби надіслати, з поясненням, як її виправити. На синьому фоні ставте \`tone="accent"\`.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField/FormField";

<FormField label="Ім'я" name="name" />
<FormField label="Пошта" type="email" defaultValue="polina@example.com" />
<FormField label="Пошта" error errorText="Вкажіть пошту у форматі name@example.com" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    defaultValue: { control: "text", name: "defaultValue (значення поля)" },
    tone: { control: "select", options: ["canvas", "accent"] },
    multiline: { control: "boolean" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Пошта",
    name: "email",
    type: "email",
    placeholder: "name@example.com",
    defaultValue: "",
    tone: "canvas",
    multiline: false,
    error: false,
    errorText: "Вкажіть пошту у форматі name@example.com",
    disabled: false,
  },
  // Зміна defaultValue сама поле не оновлює: key перемальовує його.
  render: (args) => (
    <div className={`w-full max-w-md p-8 ${args.tone === "accent" ? "bg-accent" : "bg-canvas"}`}>
      <FormField key={String(args.defaultValue)} {...args} />
    </div>
  ),
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
