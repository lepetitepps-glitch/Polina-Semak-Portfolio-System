"use client";

import Link from "next/link";
import { useEffect, useId, useState, type ReactNode } from "react";
import { Button } from "../Button/Button";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса сторінки або якір на секцію (`#cases`). */
  href: string;
  /** Код аркуша перед текстом, наприклад `A-02`. */
  code?: string;
  /** Показувати пункт лише в згорнутому меню (наприклад, Home: на широкому екрані його замінює логотип). */
  mobileOnly?: boolean;
}

export interface NavigationProps {
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** `href` активного пункту (поточна сторінка). */
  activeHref?: string;
  /** Додатковий вміст у кінці згорнутого меню (наприклад, головна кнопка). Лише на вузькому екрані. */
  extra?: ReactNode;
  /** Тло, на якому стоїть меню: `accent` (синє) робить пункти на широкому екрані світлими. */
  tone?: "canvas" | "accent";
  /** Додатковий клас для зовнішнього елемента. */
  className?: string;
}

const link =
  "flex items-baseline gap-2 whitespace-nowrap px-2 py-3 text-ui font-sans " +
  "outline-offset-2 focus-visible:outline-2 lg:py-2";
const linkLight = "text-ink hover:text-accent focus-visible:outline-ink";
const linkOnAccent =
  "text-ink hover:text-accent focus-visible:outline-ink lg:text-surface lg:hover:text-surface lg:hover:underline lg:focus-visible:outline-surface";

const activeLink = "underline decoration-2 underline-offset-4";

/**
 * Меню сайту. На широкому екрані пункти в рядок. Нижче 1024 px меню
 * згортається в кнопку, відкрите меню лежить поверх контенту й
 * закривається клавішею Escape.
 */
export function Navigation({
  items,
  activeHref,
  extra,
  tone = "canvas",
  className = "",
}: NavigationProps) {
  const onAccent = tone === "accent";
  const [open, setOpen] = useState(false);
  const id = useId();
  const buttonId = `${id}-button`;
  const listId = `${id}-list`;

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById(buttonId)?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, buttonId]);

  return (
    <nav aria-label="Main" className={`relative ${className}`}>
      <div className="lg:hidden">
        <Button
          id={buttonId}
          variant={onAccent ? "inverse-outline" : "secondary"}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </Button>
      </div>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute top-full right-0 z-10 mt-2 w-64 flex-col gap-2 border border-line bg-surface p-4 rounded-card lg:static lg:mt-0 lg:flex lg:w-auto lg:flex-row lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0`}
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href} className={item.mobileOnly ? "lg:hidden" : ""}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${link} ${onAccent ? linkOnAccent : linkLight} ${active ? activeLink : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.code && (
                  <span className={`text-caption font-mono font-medium ${onAccent ? "text-accent lg:text-surface" : "text-accent"}`}>
                    {item.code}
                  </span>
                )}
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
        {extra && <li className="pt-2 lg:hidden">{extra}</li>}
      </ul>
    </nav>
  );
}
