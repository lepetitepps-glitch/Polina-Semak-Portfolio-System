import type { ReactNode } from "react";
import { FontValue, TokenValue } from "./TokenValue";

/*
  Блоки сторінки «Токени». Тут немає жодного значення (hex, px, пропорції):
  кольори, розміри й радіуси беруться з токенів @theme через класи,
  а підписи значень читаються з цих токенів під час роботи сторінки.
  Коли в @theme з'являється новий токен, додай його сюди рядком у відповідний список.
*/

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-title text-ink">{title}</h2>
        {note ? <p className="text-small text-ink-muted">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="font-mono text-caption uppercase text-ink-muted">{children}</p>;
}

export function TokensPage({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-8 bg-canvas p-6 text-ink font-sans">{children}</div>;
}

// Повні рядки класів: Tailwind знаходить їх у файлі, тому не збирай їх із шматків.
const colors = [
  { name: "canvas", role: "фон сторінки", chip: "bg-canvas", variable: "--color-canvas" },
  { name: "surface", role: "картки, поля; текст на синьому й темному", chip: "bg-surface", variable: "--color-surface" },
  { name: "line", role: "розділювачі, рамки карток", chip: "bg-line", variable: "--color-line" },
  { name: "accent", role: "акцент", chip: "bg-accent", variable: "--color-accent" },
  { name: "ink", role: "текст; фон темних секцій", chip: "bg-ink", variable: "--color-ink" },
  { name: "ink-muted", role: "приглушений текст", chip: "bg-ink-muted", variable: "--color-ink-muted" },
  { name: "danger", role: "помилка на світлому (пропозиція)", chip: "bg-danger", variable: "--color-danger" },
  { name: "danger-on-accent", role: "помилка на синьому (пропозиція)", chip: "bg-danger-on-accent", variable: "--color-danger-on-accent" },
  { name: "ink-muted-dark", role: "приглушений текст на темному", chip: "bg-ink-muted-dark", variable: "--color-ink-muted-dark" },
  { name: "line-dark", role: "лінії на темному", chip: "bg-line-dark", variable: "--color-line-dark" },
];

export function Colors() {
  return (
    <Section title="Кольори" note="Назва за роллю, не за кольором. Hex читається з @theme.">
      <div className="grid grid-cols-4 gap-4">
        {colors.map((c) => (
          <div key={c.name} className="flex flex-col gap-2">
            <div className={`aspect-cover w-full border border-ink-muted ${c.chip}`} />
            <p className="text-ui text-ink">{c.name}</p>
            <p className="text-small text-ink-muted">{c.role}</p>
            <Label>
              <TokenValue names={[c.variable]} />
            </Label>
          </div>
        ))}
      </div>
    </Section>
  );
}

const fonts = [
  { id: "font-sample-sans", name: "font-sans", cls: "font-sans", sample: "Велика архітектура · Great architecture 0123" },
  { id: "font-sample-mono", name: "font-mono", cls: "font-mono", sample: "Мітка · Portfolio 2026 · 01" },
  // У Homemade Apple немає кирилиці, тому зразок лише латиницею.
  { id: "font-sample-hand", name: "font-hand", cls: "font-hand", sample: "sketch → wireframe → site" },
];

export function Fonts() {
  return (
    <Section title="Шрифти" note="Застосований шрифт читається з елемента-зразка. Якщо тут запасний шрифт, шрифт не підключився.">
      <div className="flex flex-col gap-6">
        {fonts.map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <Label>
              {f.name} · <FontValue targetId={f.id} />
            </Label>
            <p id={f.id} className={`${f.cls} text-lead text-ink`}>
              {f.sample}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const sizes = [
  { name: "text-caption", cls: "text-caption font-mono uppercase", token: "--text-caption", sample: "Мітка (Portfolio 2026)" },
  { name: "text-caption + font-medium", cls: "text-caption font-mono font-medium", token: "--text-caption", sample: "01 02 03", weight: false },
  { name: "text-ui", cls: "text-ui", token: "--text-ui", sample: "Let's talk about your website →" },
  { name: "text-small", cls: "text-small", token: "--text-small", sample: "Короткий текст у картках і рядках" },
  { name: "text-body", cls: "text-body", token: "--text-body", sample: "Основний текст сторінки, один-два речення" },
  { name: "text-lead", cls: "text-lead", token: "--text-lead", sample: "Вступний текст під заголовком" },
  { name: "text-title", cls: "text-title", token: "--text-title", sample: "Назва проєкту" },
  { name: "text-heading", cls: "text-heading", token: "--text-heading", sample: "Заголовок розділу" },
  { name: "text-page", cls: "text-page", token: "--text-page", sample: "Заголовок сторінки" },
  { name: "text-display", cls: "text-display", token: "--text-display", sample: "Great architecture" },
  { name: "text-proof", cls: "text-proof", token: "--text-proof", sample: "+240%" },
  { name: "text-hand", cls: "font-hand text-hand", token: "--text-hand", sample: "sketch → wireframe → site" },
];

export function TypeScale() {
  return (
    <Section
      title="Розміри тексту"
      note="Розмір / висота рядка / трекінг / жирність. На вузькому екрані (Viewport у тулбарі Storybook) title, heading, page, display і proof перемикаються на мобільні значення."
    >
      <div className="flex flex-col gap-6">
        {sizes.map((s) => (
          <div key={s.name} className="flex flex-col gap-2 border-t border-line pt-3">
            <Label>
              {s.name} ·{" "}
              {s.weight === false ? (
                <TokenValue names={[s.token, `${s.token}--line-height`, `${s.token}--letter-spacing`]} />
              ) : (
                <TokenValue
                  names={[s.token, `${s.token}--line-height`, `${s.token}--letter-spacing`, `${s.token}--font-weight`]}
                />
              )}
            </Label>
            <p className={`${s.cls} text-ink`}>{s.sample}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const radii = [
  { name: "rounded-control", note: "кнопки, поля", tile: "rounded-control aspect-cover", variable: "--radius-control" },
  { name: "rounded-card", note: "картки", tile: "rounded-card aspect-cover", variable: "--radius-card" },
  { name: "rounded-full", note: "лише мітка-виніс і лупа", tile: "rounded-full aspect-square", variable: "--radius-full" },
];

export function Radii() {
  return (
    <Section title="Радіуси" note="Кути в макеті прямі, тому два перші радіуси нульові; коло лише для мітки-виносу.">
      <div className="grid grid-cols-3 gap-4">
        {radii.map((r) => (
          <div key={r.name} className="flex flex-col gap-2">
            <div className={`w-full border border-ink bg-surface ${r.tile}`} />
            <p className="text-ui text-ink">{r.name}</p>
            <p className="text-small text-ink-muted">{r.note}</p>
            <Label>
              <TokenValue names={[r.variable]} />
            </Label>
          </div>
        ))}
      </div>
    </Section>
  );
}

const aspects = [
  { name: "aspect-cover", note: "обкладинка картки", tile: "aspect-cover", variable: "--aspect-cover" },
  { name: "aspect-screen", note: "скріншоти робіт", tile: "aspect-screen", variable: "--aspect-screen" },
  { name: "aspect-wide", note: "широкі екрани в кейсі", tile: "aspect-wide", variable: "--aspect-wide" },
  { name: "aspect-phone", note: "екран телефону", tile: "aspect-phone", variable: "--aspect-phone" },
  { name: "aspect-portrait", note: "портрет", tile: "aspect-portrait", variable: "--aspect-portrait" },
];

export function Aspects() {
  return (
    <Section title="Пропорції картинок">
      <div className="grid grid-cols-5 gap-4">
        {aspects.map((a) => (
          <div key={a.name} className="flex flex-col gap-2">
            <div className={`w-full border border-ink-muted bg-surface ${a.tile}`} />
            <p className="text-ui text-ink">{a.name}</p>
            <p className="text-small text-ink-muted">{a.note}</p>
            <Label>
              <TokenValue names={[a.variable]} />
            </Label>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function PageLayout() {
  return (
    <Section
      title="Розкладка сторінки"
      note="Лише для сторінок, не для компонентів. Смуги показують ширину контенту й відстань між секціями."
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="h-8 w-full max-w-page border border-ink-muted bg-surface" />
          <p className="text-ui text-ink">max-w-page (ширина контенту)</p>
          <Label>
            <TokenValue names={["--container-page"]} />
          </Label>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-section w-full border border-ink-muted bg-surface" />
          <p className="text-ui text-ink">py-section (між секціями)</p>
          <Label>
            <TokenValue names={["--spacing-section"]} />
          </Label>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-section-compact w-full border border-ink-muted bg-surface" />
          <p className="text-ui text-ink">py-section-compact (сторінка кейсу)</p>
          <Label>
            <TokenValue names={["--spacing-section-compact"]} />
          </Label>
        </div>
      </div>
    </Section>
  );
}
