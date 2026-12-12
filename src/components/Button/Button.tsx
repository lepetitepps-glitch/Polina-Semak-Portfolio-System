import Link from "next/link";
import { useId, type ComponentProps, type MouseEvent } from "react";
import { Arrow } from "./Arrow";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "inverse-outline";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ComponentProps<"button">, "disabled"> {
  /** Вигляд кнопки. `primary` і `secondary` для світлого фону; `inverse` і `inverse-outline` для синього (`accent`). */
  variant?: ButtonVariant;
  /** Розмір: `md` звичайний, `lg` великий. */
  size?: ButtonSize;
  /** Стрілка після тексту. */
  arrow?: boolean;
  /** Якщо вказано, кнопка стає посиланням (`#cases`, `/work`, `mailto:`). */
  href?: string;
  /** На телефоні кнопка на всю ширину. */
  fullWidthOnMobile?: boolean;
  /** Вимкнена кнопка. Лишається у фокусі (aria-disabled), але не спрацьовує. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона недоступна. Зв'язане через aria-describedby. */
  disabledReason?: string;
}

const base =
  "inline-flex items-center justify-center gap-3 border text-ui font-sans rounded-control " +
  "outline-offset-2 focus-visible:outline-2";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent border-accent text-surface hover:bg-ink hover:border-ink focus-visible:outline-ink",
  secondary:
    "bg-transparent border-ink-muted text-ink hover:bg-ink hover:border-ink hover:text-surface focus-visible:outline-ink",
  inverse:
    "bg-surface border-surface text-accent hover:bg-ink hover:border-ink hover:text-surface focus-visible:outline-surface",
  "inverse-outline":
    "bg-transparent border-surface text-surface hover:bg-surface hover:text-accent focus-visible:outline-surface",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

const disabledStyle =
  "bg-line border-line text-ink-muted cursor-not-allowed focus-visible:outline-ink";

const external = /^(https?:|mailto:|tel:)/;

/**
 * Кнопка дизайн-системи. Чотири варіанти й два розміри.
 * Вимкнена кнопка не має атрибута `disabled`: вона лишається у фокусі,
 * а причину читач екрана чує через `aria-describedby`.
 */
export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  href,
  fullWidthOnMobile = false,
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
    fullWidthOnMobile ? "max-md:w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {arrow && <Arrow />}
    </>
  );

  const wrapper = `inline-flex flex-col items-start gap-2 ${fullWidthOnMobile ? "max-md:w-full" : ""}`;

  if (href && !disabled) {
    return external.test(href) ? (
      <a data-still="" href={href} className={classes}>
        {content}
      </a>
    ) : (
      <Link data-still="" href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <div className={wrapper}>
      <button
        data-still=""
        {...rest}
        type={type}
        className={classes}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
        onClick={handleClick}
      >
        {content}
      </button>
      {hasReason && (
        <p id={reasonId} className="text-small text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
