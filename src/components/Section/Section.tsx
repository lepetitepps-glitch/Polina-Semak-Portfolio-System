import type { ReactNode } from "react";
import { TitleBlock } from "../TitleBlock/TitleBlock";

export type SectionTone = "canvas" | "ink" | "accent";

export interface SectionProps {
  /** Номер секції в лівому полі, наприклад `02`. */
  number?: string;
  /** Мітка секції, пишеться в дужках: `Projects` → `(PROJECTS)`. */
  label?: string;
  /** Номер аркуша для штампа внизу секції. Без нього штамп не показується. */
  sheet?: string;
  /** Тло секції: `canvas` (світле), `ink` (темне), `accent` (синє з сіткою). */
  tone?: SectionTone;
  /** Якір для посилань (`cases` → `#cases`). */
  id?: string;
  children: ReactNode;
}

const tones: Record<SectionTone, string> = {
  canvas: "bg-canvas text-ink border-line",
  ink: "bg-ink text-surface border-line-dark blueprint-grid-on-ink",
  accent: "bg-accent text-surface border-accent blueprint-grid-on-accent",
};

/**
 * Секція сторінки: ліворуч поле з номером і міткою, праворуч контент.
 * На вузькому екрані поле лягає над контентом. Відстань між секціями `py-section`.
 */
export function Section({
  number,
  label,
  sheet,
  tone = "canvas",
  id,
  children,
}: SectionProps) {
  return (
    <section id={id} className={`border-t px-4 py-section md:px-8 ${tones[tone]}`}>
      <div className="mx-auto grid max-w-page gap-8 md:grid-cols-12">
        <div className="flex flex-col md:col-span-2" data-reveal-group={id === "rfi" ? undefined : ""}>
          {number && (
            <p className={`text-caption font-mono font-medium ${tone === "canvas" ? "text-accent" : "text-surface"}`}>
              {number}
            </p>
          )}
          {label && (
            <p
              className={`text-caption font-mono uppercase ${tone === "canvas" ? "text-ink-muted" : tone === "ink" ? "text-ink-muted-dark" : "text-surface"}`}
            >
              ({label})
            </p>
          )}
        </div>
        <div className="flex flex-col gap-8 md:col-span-10" data-reveal-group={id === "rfi" ? undefined : ""}>
          {children}
          {sheet && <TitleBlock sheet={sheet} tone={tone} />}
        </div>
      </div>
    </section>
  );
}
