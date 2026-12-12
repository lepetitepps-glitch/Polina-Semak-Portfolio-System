import Link from "next/link";

export interface SiteFooterItem {
  code: string;
  label: string;
  href: string;
}

export interface SiteFooterProps {
  /** Ім'я в логотипі. */
  name: string;
  /** Пункти «Sheet index» з кодами аркушів. */
  items: readonly SiteFooterItem[];
  /** Місце й рік, наприклад `Vancouver, WA`. */
  place: string;
  year: string;
}

/** Футер сайту: ім'я, індекс аркушів (посилання на сторінки), місце й рік. */
export function SiteFooter({ name, items, place, year }: SiteFooterProps) {
  return (
    <footer className="border-t border-line bg-canvas px-4 py-8 text-ink md:px-8">
      <div className="mx-auto grid max-w-page items-center gap-6 md:grid-cols-12">
        <p className="text-ui md:col-span-3">{name}</p>
        <nav aria-label="Sheet index" className="flex flex-col gap-3 md:col-span-6 md:flex-row md:items-baseline md:gap-6">
          <p className="text-caption font-mono uppercase text-ink-muted">(Sheet index)</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-baseline gap-2 text-ui outline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <span className="text-caption font-mono font-medium text-accent">{item.code}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-caption font-mono uppercase text-ink-muted md:col-span-3 md:text-right">
          ({place}) &nbsp;© {year}
        </p>
      </div>
    </footer>
  );
}
