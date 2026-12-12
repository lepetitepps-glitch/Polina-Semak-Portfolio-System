export interface ProcessStep {
  title: string;
  text: string;
}

export interface ProcessStepsProps {
  steps: readonly ProcessStep[];
  /** Скільки перших кроків належить до першої фази (дизайн і концепція). Решта: друга фаза. */
  firstPhaseCount?: number;
  /** Підписи фаз у дужках. */
  phases?: [string, string];
}

/** Кроки процесу в рядок із синіми лініями між ними. Над кроками підписи фаз. На вузькому екрані кроки стають колонкою. */
export function ProcessSteps({
  steps,
  firstPhaseCount = 4,
  phases = ["Design and concept", "Website"],
}: ProcessStepsProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="hidden grid-cols-5 gap-6 xl:grid">
        <p
          className="border-b border-line pb-2 text-caption font-mono uppercase text-ink-muted"
          style={{ gridColumn: `span ${firstPhaseCount}` }}
        >
          ({phases[0]})
        </p>
        <p
          className="border-b border-line pb-2 text-caption font-mono uppercase text-ink-muted"
          style={{ gridColumn: `span ${steps.length - firstPhaseCount}` }}
        >
          ({phases[1]})
        </p>
      </div>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-3 border-l border-accent pl-3 pb-6">
            <span className="text-caption font-mono font-medium text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-title">{step.title}</h3>
            <p className="text-small text-ink">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
