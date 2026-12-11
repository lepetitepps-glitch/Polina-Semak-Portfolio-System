import { useId, type ComponentProps, type MouseEvent } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ComponentProps<"button">, "disabled"> {
  /** Вигляд кнопки: `primary` на кольорі accent, `secondary` без заливки з межею. */
  variant?: ButtonVariant;
  /** Розмір: `md` звичайний, `lg` великий. */
  size?: ButtonSize;
  /** Вимкнена кнопка. Лишається у фокусі (aria-disabled), але не спрацьовує. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона недоступна. Зв'язане через aria-describedby. */
  disabledReason?: string;
}

const base =
  "inline-flex items-center justify-center border text-ui font-sans rounded-control " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent border-accent text-surface hover:bg-ink hover:border-ink",
  secondary:
    "bg-transparent border-ink-muted text-ink hover:bg-ink hover:border-ink hover:text-surface",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

const disabledStyle =
  "bg-line border-line text-ink-muted cursor-not-allowed";

/**
 * Кнопка дизайн-системи. Два варіанти й два розміри.
 * Вимкнена кнопка не має атрибута `disabled`: вона лишається у фокусі,
 * а причину читач екрана чує через `aria-describedby`.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  type = "button",
  className = "",
  onClick,
  children,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  const classes = [
    base,
    sizes[size],
    disabled ? disabledStyle : variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...rest}
        type={type}
        className={classes}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
        onClick={handleClick}
      >
        {children}
      </button>
      {hasReason && (
        <p id={reasonId} className="text-small text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
