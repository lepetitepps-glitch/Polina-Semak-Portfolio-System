import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "../Button/Arrow";

export interface TextLinkProps {
  /** Куди веде посилання: сторінка або якір (`#cases`). */
  href: string;
  /** Стрілка назад (ліворуч) замість стрілки вперед. */
  back?: boolean;
  /** `canvas` на світлому, `accent` на синьому (текст `surface`). */
  tone?: "canvas" | "accent";
  children: ReactNode;
  className?: string;
}

/** Текстове посилання кольору `accent` зі стрілкою: «Read the case study →», «← Back to Work». */
export function TextLink({ href, back = false, tone = "canvas", children, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 self-start text-ui underline underline-offset-4 outline-offset-2 focus-visible:outline-2 ${tone === "accent" ? "text-surface hover:no-underline focus-visible:outline-surface" : "text-accent hover:text-ink focus-visible:outline-ink"} ${className}`}
    >
      {back && <Arrow back />}
      <span>{children}</span>
      {!back && <Arrow />}
    </Link>
  );
}
