import { useId, type ComponentProps } from "react";

export interface FormFieldProps
  extends Omit<ComponentProps<"input">, "size" | "children"> {
  /** Підпис над полем. Обов'язковий: поле без підпису недоступне для читача екрана. */
  label: string;
  /** Стан помилки: межа й текст `danger`, іконка, `aria-invalid`. */
  error?: boolean;
  /** Текст помилки під полем. Показується, лише коли `error` увімкнено. */
  errorText?: string;
  /** Тло, на якому стоїть поле: `canvas` (світле) або `accent` (синє: межа й текст `surface`, підпис mono). */
  tone?: "canvas" | "accent";
  /** Багаторядкове поле (`textarea`) для повідомлення. */
  multiline?: boolean;
}

const control =
  "w-full text-small font-sans rounded-control border px-4 py-3 outline-offset-2 focus-visible:outline-2";

const toneStyles = {
  canvas: {
    label: "text-ui text-ink font-sans",
    control: `${control} bg-surface text-ink placeholder:text-ink-muted focus-visible:outline-ink`,
    normal: "border-ink-muted hover:border-ink",
    invalid: "border-danger hover:border-danger",
    off: "bg-canvas border-line text-ink-muted cursor-not-allowed placeholder:text-ink-muted",
    errorText: "text-danger",
  },
  accent: {
    label: "text-caption font-mono uppercase text-surface",
    control: `${control} bg-transparent text-surface placeholder:text-surface/85 focus-visible:outline-surface`,
    normal: "border-surface hover:bg-surface/10",
    invalid: "border-danger-on-accent hover:border-danger-on-accent",
    off: "bg-transparent border-surface/50 text-surface/50 cursor-not-allowed placeholder:text-surface/50",
    errorText: "text-danger-on-accent",
  },
} as const;

/**
 * Поле форми з підписом: однорядкове або багаторядкове, на світлому чи синьому фоні.
 * Підпис завжди над полем, помилка з іконкою під ним.
 */
export function FormField({
  label,
  error = false,
  errorText,
  tone = "canvas",
  multiline = false,
  disabled = false,
  className = "",
  id,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const showError = error && !disabled;
  const t = toneStyles[tone];
  const classes = `${t.control} ${disabled ? t.off : showError ? t.invalid : t.normal}`;
  const shared = {
    id: fieldId,
    disabled,
    "aria-invalid": showError || undefined,
    "aria-describedby": showError && errorText ? errorId : undefined,
    className: classes,
  };

  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label htmlFor={fieldId} className={t.label}>
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(rest as ComponentProps<"textarea">)}
          {...shared}
          rows={4}
        />
      ) : (
        <input {...rest} {...shared} />
      )}
      {showError && errorText && (
        <p id={errorId} className={`flex items-start gap-2 text-small font-sans ${t.errorText}`}>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="mt-1 h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="8" cy="8" r="7" />
            <path d="M8 4.5v4" strokeLinecap="round" />
            <circle cx="8" cy="11.25" r="0.5" fill="currentColor" />
          </svg>
          <span>{errorText}</span>
        </p>
      )}
    </div>
  );
}
