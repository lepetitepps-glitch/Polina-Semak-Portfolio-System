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

/** Блок доказу: велике число, написане маркером трохи вгору (воно «пишеться», коли з'являється в кадрі), і пояснення над синьою лінією. */
export function ProofNumber({ value, title, note }: ProofNumberProps) {
  return (
    <div className="flex flex-col items-stretch gap-6 lg:flex-row lg:items-center lg:gap-8">
      <p
        data-draw=""
        className="w-fit flex-none -rotate-6 px-6 py-4 font-marker text-marker whitespace-nowrap text-accent text-stroke-canvas"
      >
        {value}
      </p>
      <div className="flex min-w-0 flex-1 flex-col gap-3 border-t border-accent pt-6">
        <h2 className="text-title">{title}</h2>
        {note && <p className="text-caption font-mono uppercase text-ink-muted">({note})</p>}
      </div>
    </div>
  );
}
