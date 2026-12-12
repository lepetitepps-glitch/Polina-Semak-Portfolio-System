"use client";

import Link from "next/link";
import { Button } from "../Button/Button";
import { Navigation, type NavigationItem } from "../Navigation/Navigation";

export interface SiteHeaderProps {
  /** Ім'я в логотипі. */
  name: string;
  /** Пункти меню (з кодами аркушів). */
  items: NavigationItem[];
  /** `href` активного пункту. */
  activeHref?: string;
  /** Текст головної кнопки. */
  ctaLabel: string;
  /** Куди веде головна кнопка (якір на форму, `#rfi`, або сторінка). */
  ctaHref: string;
  /** Тло шапки: `canvas` на світлому, `accent` над синім першим екраном. */
  tone?: "canvas" | "accent";
}

/** Шапка сайту: логотип, меню, головна кнопка. На вузькому екрані меню згортається, кнопка переїжджає в нього. */
export function SiteHeader({
  name,
  items,
  activeHref,
  ctaLabel,
  ctaHref,
  tone = "canvas",
}: SiteHeaderProps) {
  const onAccent = tone === "accent";
  return (
    <header
      className={`px-4 md:px-8 ${onAccent ? "bg-accent text-surface blueprint-grid-on-accent" : "bg-canvas text-ink border-b border-line"}`}
    >
      <div className="relative mx-auto flex max-w-page items-center justify-between gap-4 py-4">
        <Link
          href="/"
          className={`whitespace-nowrap text-ui font-sans underline-offset-4 outline-offset-2 hover:underline focus-visible:outline-2 ${onAccent ? "focus-visible:outline-surface" : "focus-visible:outline-ink"}`}
        >
          {name}
        </Link>
        <Navigation
          items={items}
          activeHref={activeHref}
          tone={tone}
          className="lg:flex lg:flex-1 lg:justify-center"
          extra={
            <Button href={ctaHref} arrow fullWidthOnMobile>
              {ctaLabel}
            </Button>
          }
        />
        <Button
          href={ctaHref}
          arrow
          variant={onAccent ? "inverse" : "primary"}
          className="whitespace-nowrap max-lg:hidden"
        >
          {ctaLabel}
        </Button>
      </div>
    </header>
  );
}
