export interface RowListItem {
  /** Назва рядка. */
  title: string;
  /** Опис праворуч. */
  text: string;
}

export interface RowListProps {
  items: readonly RowListItem[];
  /** `canvas` на світлому, `ink` на темному. */
  tone?: "canvas" | "ink";
  /** Номери 01, 02… ліворуч. */
  numbered?: boolean;
  /** `description`: праворуч опис. `value`: праворуч значення (наприклад, ціна) великим шрифтом, вирівняне вправо. */
  aside?: "description" | "value";
}

const tones = {
  canvas: { border: "border-line", number: "text-accent", text: "text-ink" },
  ink: { border: "border-line-dark", number: "text-surface", text: "text-surface" },
} as const;

/** Нумеровані рядки, розділені лініями: спостереження, аудиторія, варіанти редизайну. Назва ліворуч, опис праворуч. */
export function RowList({ items, tone = "canvas", numbered = true, aside = "description" }: RowListProps) {
  const t = tones[tone];
  return (
    <ol className={`flex flex-col border-b ${t.border}`}>
      {items.map((item, index) => (
        <li
          key={item.title}
          className={`grid gap-3 border-t py-6 md:grid-cols-12 md:gap-6 ${t.border}`}
        >
          {numbered && (
            <span className={`text-caption font-mono font-medium md:col-span-1 ${t.number}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <h3 className={`text-title ${numbered ? "md:col-span-5" : "md:col-span-6"} ${t.text}`}>
            {item.title}
          </h3>
          <p className={`md:col-span-6 ${aside === "value" ? "text-title md:text-right" : "text-small"} ${t.text}`}>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
