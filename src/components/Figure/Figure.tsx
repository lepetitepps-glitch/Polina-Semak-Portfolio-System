import type { ReactNode } from "react";

export interface FigureProps {
  /** Номер ілюстрації: `1` дає `Fig. 01`. */
  number: number;
  /** Номер на телефоні, де перша й остання ілюстрації пропущені (тоді нумерація йде з 1). */
  mobileNumber?: number;
  /** Не показувати ілюстрацію на телефоні (її замінює мобільний кадр угорі кейсу). */
  hideOnMobile?: boolean;
  /** Підпис: що змінилось і чому. */
  caption: ReactNode;
  /** Скріншот або інший вміст. */
  children: ReactNode;
}

/** Ілюстрація кейсу з підписом: мітка «Fig. 01» і пояснення під скріншотом. */
export function Figure({ number, mobileNumber = number, hideOnMobile = false, caption, children }: FigureProps) {
  return (
    <figure className={`flex flex-col gap-3 ${hideOnMobile ? "max-md:hidden" : ""}`}>
      {children}
      <figcaption className="grid gap-2 md:grid-cols-12 md:gap-6">
        <span className="text-caption font-mono font-medium uppercase text-accent md:col-span-2">
          <span className="max-md:hidden">Fig. {String(number).padStart(2, "0")}</span>
          <span className="md:hidden">Fig. {String(mobileNumber).padStart(2, "0")}</span>
        </span>
        <p className="text-small text-ink md:col-span-10">{caption}</p>
      </figcaption>
    </figure>
  );
}
