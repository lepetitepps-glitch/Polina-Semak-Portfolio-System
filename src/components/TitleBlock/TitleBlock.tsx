export type TitleBlockTone = "canvas" | "ink" | "accent";

export interface TitleBlockProps {
  /** Номер аркуша, наприклад `A-02 · 01/02`. */
  sheet: string;
  /** Масштаб. */
  scale?: string;
  /** Хто «накреслив». */
  author?: string;
  /** Рік ревізії. */
  rev?: string;
  /** На якому тлі стоїть штамп: `canvas` (світле), `ink` (темне), `accent` (синє). */
  tone?: TitleBlockTone;
  className?: string;
}

const tones: Record<TitleBlockTone, string> = {
  canvas: "border-accent text-ink",
  ink: "border-surface text-surface",
  accent: "border-surface text-surface",
};

/** Штамп креслярського аркуша, що закриває секцію: номер аркуша, масштаб, автор, ревізія. Декоративний. */
export function TitleBlock({
  sheet,
  scale = "1:1",
  author = "P. Semak",
  rev = "2027",
  tone = "canvas",
  className = "",
}: TitleBlockProps) {
  return (
    <div className={`flex justify-end ${className}`}>
      <ul
        aria-hidden="true"
        className={`flex flex-wrap border text-caption font-mono uppercase ${tones[tone]}`}
      >
        {[sheet, `Scale ${scale}`, `Drawn by ${author}`, `Rev. ${rev}`].map((item, index) => (
          <li
            key={item}
            className={`px-3 py-2 ${index > 0 ? "border-l" : ""} ${tone === "canvas" ? "border-accent" : "border-surface"}`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
