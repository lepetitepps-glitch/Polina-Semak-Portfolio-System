export interface PackageCardRow {
  /** Підпис рядка: Included, You get, Time, Starts with. */
  label: string;
  text: string;
}

export interface PackageCardProps {
  /** Номер пакета: `01`. */
  number: string;
  name: string;
  /** Ціна, наприклад `from $2,500`. */
  price: string;
  /** Чотири рядки: що входить, що отримає клієнт, скільки триває, з чого починається. */
  rows: readonly PackageCardRow[];
}

/** Картка пакета послуг: номер, назва, ціна великим шрифтом і підписані рядки з роздільниками. */
export function PackageCard({ number, name, price, rows }: PackageCardProps) {
  return (
    <article className="flex h-full flex-col gap-6 border border-line bg-surface p-6 rounded-card text-ink">
      <span className="text-caption font-mono font-medium text-accent">{number}</span>
      <h3 className="text-title">{name}</h3>
      <p className="text-heading">{price}</p>
      <dl className="flex flex-col">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-col gap-2 border-t border-line py-3">
            <dt className="text-caption font-mono uppercase text-ink-muted">{row.label}</dt>
            <dd className="text-small">{row.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
