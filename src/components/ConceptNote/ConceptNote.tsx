import type { ReactNode } from "react";

export interface ConceptNoteProps {
  /** Мітка в дужках, за замовчуванням `Note`. */
  label?: string;
  children: ReactNode;
}

/** Примітка в рамці `accent`: чесне пояснення, що проєкт концептний і цифри в ньому вигадані. */
export function ConceptNote({ label = "Note", children }: ConceptNoteProps) {
  return (
    <aside className="flex flex-col gap-2 border border-accent p-6 rounded-card">
      <p className="text-caption font-mono uppercase text-accent">({label})</p>
      <p className="text-body text-ink">{children}</p>
    </aside>
  );
}
