import type { ReactNode } from "react";

export interface ProofNumberProps {
  /** Велике число, наприклад `~20%`. */
  value: string;
  /** Що це число означає. */
  title: string;
  /** Рядок-мітка під поясненням (mono, у дужках). */
  note?: string;
  children?: ReactNode;
}

/** Блок доказу: велике число в овалі, намальованому від руки, і пояснення праворуч над синьою лінією. */
export function ProofNumber({ value, title, note }: ProofNumberProps) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-12">
      <p className="relative inline-flex self-start px-6 py-3 text-proof text-ink md:col-span-5">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 140"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="M60 22C140 4 300 6 366 36C398 52 392 98 344 116C262 142 110 138 44 108C6 90 10 44 74 20" />
        </svg>
        <span className="relative">{value}</span>
      </p>
      <div className="flex flex-col gap-3 border-t border-accent pt-6 md:col-span-7">
        <h2 className="text-title">{title}</h2>
        {note && <p className="text-caption font-mono uppercase text-ink-muted">({note})</p>}
      </div>
    </div>
  );
}
