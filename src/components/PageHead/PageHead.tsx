import type { ReactNode } from "react";
import { TitleBlock } from "../TitleBlock/TitleBlock";

export interface PageHeadProps {
  /** Код аркуша: `A-02`. */
  code: string;
  /** Мітка в дужках: `Work · 4 projects`. */
  caption: string;
  /** Заголовок сторінки (h1). */
  title: string;
  /** Вступний рядок під заголовком. */
  intro: string;
  /** Скільки аркушів на сторінці: `02` дає штамп `A-02 · 01/02`. */
  total: string;
  /** Фото праворуч (за бажанням). */
  media?: ReactNode;
}

/** Верх внутрішньої сторінки: код і мітка, великий заголовок, вступ, штамп. На фоні креслярської сітки. */
export function PageHead({ code, caption, title, intro, total, media }: PageHeadProps) {
  return (
    <section className="blueprint-grid bg-canvas px-4 py-section text-ink md:px-8">
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-8">
            <p className="flex gap-3 text-caption font-mono uppercase">
              <span className="font-medium text-accent">{code}</span>
              <span className="text-ink-muted">({caption})</span>
            </p>
            <h1 className="text-page">{title}</h1>
            <p className="max-w-xl text-lead">{intro}</p>
          </div>
          {media && <div className="md:col-span-4">{media}</div>}
        </div>
        <TitleBlock sheet={`${code} · 01/${total}`} />
      </div>
    </section>
  );
}
