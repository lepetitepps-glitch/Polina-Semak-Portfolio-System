import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactForm } from "./ContactForm";

const meta = {
  title: "Components/ContactForm",
  component: ContactForm,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Форма заявки на синьому фоні: підписи mono, поля з межею \`surface\`, світла кнопка. Після відправки замість форми з'являється подяка, а не порожня сторінка. Якщо відправка не вдалась, текст не втрачається: пропонуємо той самий лист поштою.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`endpoint\` | адреса відправки (POST, JSON) | \`/api/contact\` |
| \`email\` | пошта для запасного листа | немає (обов'язковий) |
| \`replyTime\` | термін відповіді | немає (обов'язковий) |
| \`nextOpening\` | коли можна взяти новий проєкт | немає (обов'язковий) |
| \`withWebsite\` | поле «поточний сайт» (необов'язкове) | \`false\` |
| \`sent\` | показати стан після відправки | \`false\` |
| \`afterSentHref\` | куди веде посилання після відправки | \`/work/clearpath\` |

### Варіанти і стани

- **форма**: штамп \`RFI | TO | RE | REPLY\`, поля 01–03 (04 за \`withWebsite\`), кнопка \`inverse\`, рядок доступності.
- **sending**: кнопка вимкнена, текст «Sending…».
- **failed**: помилка \`danger-on-accent\` і посилання на лист поштою.
- **sent**: подяка, рукописний підпис, посилання на кейс. Фокус переходить на повідомлення.

### Токени

Кольори: \`accent\`, \`surface\`, \`danger-on-accent\`. Текст: \`text-heading\`, \`text-body\`, \`text-caption font-mono\`, \`text-hand\`. Складається з \`FormField\`, \`Button\`, \`TextLink\`. Відступи: кроки 8, 12, 16, 24, 32 px.

### Коли використовувати

У синій секції заявки (Home і Contact). Сервер: \`src/app/api/contact/route.ts\` (потрібна змінна \`RESEND_API_KEY\`; без неї форма пропонує лист поштою).

### Як брати в код

\`\`\`tsx
<ContactForm email="…" replyTime="1 day" nextOpening="January 2027" withWebsite />
\`\`\`
`,
      },
    },
  },
  argTypes: { sent: { control: "boolean" }, withWebsite: { control: "boolean" } },
  args: { email: "hello@example.com", replyTime: "1 day", nextOpening: "January 2027", withWebsite: true, sent: false },
  render: (args) => (
    <div className="bg-accent p-8 text-surface">
      <div className="max-w-xl">
        <ContactForm key={String(args.sent)} {...args} />
      </div>
    </div>
  ),
} satisfies Meta<typeof ContactForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
