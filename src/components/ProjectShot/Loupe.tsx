"use client";

import { useEffect, useRef } from "react";

/** Діаметр у px і наскільки ближче бачить картинка всередині. */
const SIZE = 64;
const ZOOM = 1.08;
/** Яку частку шляху до курсора лупа проходить за кадр: м'яке відставання. */
const FOLLOW = 0.18;

/**
 * Маленьке скельце, що йде за мишею над скріншотом: усередині трохи більше деталей.
 * Є лише на комп'ютері з мишею й дозволеним рухом. Бере кольорове зображення
 * (останнє `img` батьківського елемента).
 */
export function Loupe() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const loupe = ref.current;
    const screen = loupe?.parentElement;
    if (!loupe || !screen) return;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );

    let frame = 0;
    let to = { x: 0, y: 0 };
    let at = { x: 0, y: 0 };

    const draw = () => {
      at = { x: at.x + (to.x - at.x) * FOLLOW, y: at.y + (to.y - at.y) * FOLLOW };
      const image = Array.from(screen.querySelectorAll("img")).pop();
      if (image?.currentSrc && image.naturalWidth) {
        const { width, height } = screen.getBoundingClientRect();
        // Той самий кадр, що object-fit: cover, потім трохи ближче навколо курсора.
        const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const drawn = { width: image.naturalWidth * cover, height: image.naturalHeight * cover };
        const offset = { x: (width - drawn.width) / 2, y: (height - drawn.height) / 2 };
        loupe.style.backgroundImage = `url("${image.currentSrc}")`;
        loupe.style.backgroundSize = `${drawn.width * ZOOM}px ${drawn.height * ZOOM}px`;
        loupe.style.backgroundPosition = `${SIZE / 2 - (at.x - offset.x) * ZOOM}px ${
          SIZE / 2 - (at.y - offset.y) * ZOOM
        }px`;
      }
      loupe.style.translate = `${at.x - SIZE / 2}px ${at.y - SIZE / 2}px`;
      const settled = Math.abs(to.x - at.x) < 0.2 && Math.abs(to.y - at.y) < 0.2;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !allowed.matches) return;
      const box = screen.getBoundingClientRect();
      to = { x: event.clientX - box.left, y: event.clientY - box.top };
      // На вході вона з'являється під курсором, а не летить до нього.
      if (!loupe.hasAttribute("data-on")) at = to;
      loupe.setAttribute("data-on", "");
      frame ||= requestAnimationFrame(draw);
    };
    const leave = () => loupe.removeAttribute("data-on");

    screen.addEventListener("pointermove", move);
    screen.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      screen.removeEventListener("pointermove", move);
      screen.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      style={{ width: SIZE, height: SIZE }}
      className="pointer-events-none absolute top-0 left-0 rounded-full border border-accent bg-no-repeat opacity-0 contrast-110 transition-opacity duration-200 data-[on]:opacity-100 motion-reduce:transition-none"
    />
  );
}
