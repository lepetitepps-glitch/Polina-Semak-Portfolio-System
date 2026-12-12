import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Кнопка для головних дій на сторінці: надіслати форму, написати мені, відкрити кейс.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`variant\` | \`primary\`, \`secondary\`, \`inverse\`, \`inverse-outline\` | \`primary\` |
| \`size\` | \`md\`, \`lg\` | \`md\` |
| \`arrow\` | стрілка після тексту | \`false\` |
| \`href\` | кнопка стає посиланням (\`#cases\`, \`/work\`, \`mailto:\`) | немає |
| \`fullWidthOnMobile\` | на телефоні на всю ширину | \`false\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під кнопкою | немає |

Решта атрибутів \`<button>\` (\`type\`, \`onClick\`, \`aria-*\`) передаються як є. Тип за замовчуванням \`button\`.

### Варіанти і стани

- **primary**: заливка \`accent\`, текст \`surface\`. Контраст тексту до фону близько 6,1:1 (потрібно не менше 4,5:1).
- **secondary**: без заливки, межа \`ink-muted\` (контраст до \`canvas\` не менше 3:1), текст \`ink\`.
- **inverse** (на синьому \`accent\`): заливка \`surface\`, текст \`accent\`. **inverse-outline**: без заливки, межа й текст \`surface\`; hover: заливка \`surface\`. Focus: контур \`surface\`.
- **hover**: фон \`ink\`, текст \`surface\`, у обох варіантів.
- **focus** (Tab): контур \`ink\` завтовшки 2 px з відступом, видно на фоні \`canvas\`.
- **disabled**: фон і межа \`line\`, текст \`ink-muted\`. Кнопка стоїть через \`aria-disabled\`, тому лишається у фокусі й не спрацьовує на клік. Під нею з'являється пояснення (\`disabledReason\`), зв'язане через \`aria-describedby\`.
- Розміри: \`md\` (відступи 24 × 12 px), \`lg\` (32 × 16 px). Кути \`rounded-control\`.

### Токени

Кольори: \`accent\`, \`surface\`, \`ink\`, \`ink-muted\`, \`line\`. Стрілка: \`Arrow\` (у тій самій теці). Текст: \`text-ui\` (кнопка), \`text-small\` (пояснення), \`font-sans\`. Радіус: \`rounded-control\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

Для дії, яку виконує користувач: надіслати, написати, відкрити. Одна \`primary\` на екран, решта \`secondary\`. Для переходу на іншу сторінку краще посилання. Вимикай кнопку лише з поясненням, чому вона недоступна.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button/Button";

<Button>Написати мені</Button>
<Button variant="secondary" size="lg">Мої роботи</Button>
<Button disabled disabledReason="Заповніть усі поля форми">Надіслати</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "inverse", "inverse-outline"] },
    arrow: { control: "boolean" },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    arrow: false,
    disabled: false,
    disabledReason: "Заповніть усі поля форми",
  },
  decorators: [
    (Story, context) => (
      <div className={`p-8 ${String(context.args.variant).startsWith("inverse") ? "bg-accent" : "bg-canvas"}`}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
