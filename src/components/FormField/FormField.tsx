import { useId, type ComponentProps } from "react";

export interface FormFieldProps
  extends Omit<ComponentProps<"input">, "size" | "children"> {
  /** Підпис над полем. Обов'язковий: поле без підпису недоступне для читача екрана. */
  label: string;
  /** Стан помилки: межа й текст `danger`, іконка, `aria-invalid`. */
  error?: boolean;
  /** Текст помилки під полем. Показується, лише коли `error` увімкнено. */
  errorText?: string;
}

const control =
  "w-full bg-surface text-ink text-small font-sans rounded-control border px-4 py-3 " +
  "placeholder:text-ink-muted outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";

const normal = "border-ink-muted hover:border-ink";
const invalid = "border-danger hover:border-danger";
const off =
  "bg-canvas border-line text-ink-muted cursor-not-allowed placeholder:text-ink-muted";

/**
 * Текстове поле з підписом. Підпис завжди над полем,
 * помилка з іконкою під ним.
 */
export function FormField({
  label,
  error = false,
  errorText,
  disabled = false,
  className = "",
  id,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const showError = error && !disabled;

  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label htmlFor={fieldId} className="text-ui text-ink font-sans">
        {label}
      </label>
      <input
        {...rest}
        id={fieldId}
        disabled={disabled}
        aria-invalid={showError || undefined}
        aria-describedby={showError && errorText ? errorId : undefined}
        className={`${control} ${disabled ? off : showError ? invalid : normal}`}
      />
      {showError && errorText && (
        <p
          id={errorId}
          className="flex items-start gap-2 text-small text-danger font-sans"
        >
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
