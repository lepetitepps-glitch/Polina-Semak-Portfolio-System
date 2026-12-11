"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Button } from "../Button/Button";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса сторінки. */
  href: string;
}

export interface NavigationProps {
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** `href` активного пункту (поточна сторінка). */
  activeHref?: string;
  /** Додатковий клас для зовнішнього елемента. */
  className?: string;
}

const link =
  "block px-2 py-3 text-ui font-sans text-ink hover:text-accent " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink md:py-2";

const activeLink = "underline decoration-2 underline-offset-4";

/**
 * Меню сайту. На широкому екрані пункти в рядок. Нижче 768 px меню
 * згортається в кнопку, відкрите меню лежить поверх контенту й
 * закривається клавішею Escape.
 */
export function Navigation({
  items,
  activeHref,
  className = "",
}: NavigationProps) {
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
    <nav aria-label="Головне меню" className={`relative ${className}`}>
      <div className="md:hidden">
        <Button
          id={buttonId}
          variant="secondary"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Закрити" : "Меню"}
        </Button>
      </div>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute top-full left-0 z-10 mt-2 w-full flex-col gap-2 border border-line bg-surface p-4 rounded-card md:static md:mt-0 md:flex md:w-auto md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${link} ${active ? activeLink : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
