"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Затримка між сусідніми елементами, що з'являються разом, мс. */
const STEP = 42;
const LONGEST_DELAY = 252;

/**
 * Тихі ефекти прокрутки: блок «збирається з піску», коли вперше потрапляє в кадр;
 * рукописні підписи (`data-draw`) пишуться; картинка, яку проминули, трохи відступає.
 *
 * Сервер нічого не ховає: чекає лише те, що ще нижче екрана, а елементи з `data-still`
 * (кнопки, ціни) не чекають ніколи. Без руху (prefers-reduced-motion) усе статично.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup = () => {};
    let cancelled = false;
    // Стартуємо, коли сторінка вже завантажена й гідрована: інакше React побачить
    // чужі атрибути в розмітці й поскаржиться на розбіжність.
    const begin = () => {
      if (!cancelled) cleanup = start();
    };
    let timer = 0;
    const onLoad = () => {
      timer = window.setTimeout(begin, 400);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    function start() {
    const waiting: HTMLElement[] = [];

    const collect = (element: Element) => {
      if (!(element instanceof HTMLElement) || element.matches("[data-still]")) return;
      // Обгортка навколо того, що має лишитись: анімуємо інших дітей.
      if (element.querySelector("[data-still]")) {
        Array.from(element.children).forEach(collect);
        return;
      }
      if (!element.getClientRects().length) return;
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.dataset.reveal = "wait";
      waiting.push(element);
    };

    document
      .querySelectorAll("[data-reveal-group]")
      .forEach((group) => Array.from(group.children).forEach(collect));

    const arrive = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Проминули стрибком (якір, швидка прокрутка): показуємо одразу, без анімації.
          if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
            arrive.unobserve(entry.target);
            delete (entry.target as HTMLElement).dataset.reveal;
          }
        }
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const element = entry.target as HTMLElement;
            arrive.unobserve(element);
            element.style.setProperty("--reveal-delay", `${Math.min(index * STEP, LONGEST_DELAY)}ms`);
            element.dataset.reveal = "in";
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    waiting.forEach((element) => arrive.observe(element));

    // Різкий стрибок (якір) може пройти повз спостерігача: усе, що опинилось вище за екран, показуємо одразу.
    let sweeping = 0;
    const sweep = () => {
      sweeping = 0;
      for (const element of waiting) {
        if (element.dataset.reveal === "wait" && element.getBoundingClientRect().bottom < 0) {
          arrive.unobserve(element);
          delete element.dataset.reveal;
        }
      }
    };
    const onScroll = () => {
      sweeping ||= requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Зібраний елемент знову стає звичайним.
    const settle = (event: AnimationEvent) => {
      const element = event.target as HTMLElement;
      if (element.dataset.reveal !== "in") return;
      delete element.dataset.reveal;
      element.style.removeProperty("--reveal-delay");
    };
    document.addEventListener("animationend", settle);

    const lines = Array.from(document.querySelectorAll<HTMLElement>("[data-draw]")).filter(
      (line) => line.getClientRects().length && line.getBoundingClientRect().top >= window.innerHeight,
    );
    const draw = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          draw.unobserve(entry.target);
          (entry.target as HTMLElement).dataset.draw = "in";
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    lines.forEach((line) => {
      line.dataset.draw = "wait";
      draw.observe(line);
    });

    const focus = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const passed =
            !entry.isIntersecting && entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0);
          entry.target.toggleAttribute("data-passed", passed);
        }
      },
      { rootMargin: "-35% 0px 0px 0px" },
    );
    document.querySelectorAll("[data-focus]").forEach((picture) => focus.observe(picture));

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(sweeping);
      arrive.disconnect();
      draw.disconnect();
      focus.disconnect();
      document.removeEventListener("animationend", settle);
      waiting.forEach((element) => delete element.dataset.reveal);
      lines.forEach((line) => (line.dataset.draw = ""));
    };
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      cleanup();
    };
  }, [pathname]);

  return null;
}
