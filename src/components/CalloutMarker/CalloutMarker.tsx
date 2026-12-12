export interface CalloutMarkerProps {
  /** Номер рішення. */
  number: number;
  /** Додатковий клас (наприклад, для позиції на скріншоті). */
  className?: string;
  style?: React.CSSProperties;
}

/** Мітка-виніс: коло з номером. Разом із лупою (`ProjectShot`) єдине місце, де вживається `rounded-full`. Декоративна, пояснення дає текст поруч. */
export function CalloutMarker({ number, className = "", style }: CalloutMarkerProps) {
  return (
    <span
      aria-hidden="true"
      style={style}
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-surface bg-accent text-caption font-mono font-medium text-surface ${className}`}
    >
      {number}
    </span>
  );
}
