"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Where the line waits for the visitor: just inside the right edge, all wireframe. */
const START = 0.98;
/** A finger has to go this far sideways before it takes the line, in px. */
const SWIPE = 6;
/** Share of the remaining way the line covers on each frame: smooths a jumpy mouse. */
const FOLLOW = 0.35;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Changes the wireframe into the finished site.
 * With a mouse the visitor draws the line across (or uses the arrow keys).
 * On a touch screen the change happens in the middle of the scroll,
 * until a finger swipes across the picture and takes over.
 * Without it both stages share the frame, half each.
 */
export function MorphStages({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = ref.current;
    const range = figure?.querySelector("input");
    const frame = range?.parentElement;
    if (!figure || !range || !frame) return;

    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /** True once the visitor has moved the line: the scroll then leaves it alone. */
    let taken = false;
    let touchStart: { x: number; y: number } | null = null;
    let scheduled = 0;

    let target = START;
    let current = START;
    let gliding = 0;

    const paint = () => figure.style.setProperty("--line", current.toFixed(4));
    const glide = () => {
      current += (target - current) * FOLLOW;
      if (Math.abs(target - current) < 0.001) current = target;
      paint();
      gliding = current === target ? 0 : requestAnimationFrame(glide);
    };
    /** `line` is where the line stands: wireframe on its left, site on its right. */
    const show = (line: number) => {
      target = line;
      if (still) {
        current = line;
        paint();
      } else {
        gliding ||= requestAnimationFrame(glide);
      }
      figure.dataset.stage = line < 0.5 ? "site" : "wire";
      range.value = String(Math.round(line * 100));
    };
    const take = (line: number) => {
      taken = true;
      figure.dataset.taken = "";
      show(line);
    };
    const takeAt = (clientX: number) => {
      const box = frame.getBoundingClientRect();
      take(clamp((clientX - box.left) / box.width));
    };

    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") touchStart = { x: event.clientX, y: event.clientY };
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return takeAt(event.clientX);
      if (!touchStart) return;
      const sideways = Math.abs(event.clientX - touchStart.x);
      // Up and down belongs to the page; only a sideways swipe moves the line.
      if (sideways > SWIPE && sideways > Math.abs(event.clientY - touchStart.y)) {
        takeAt(event.clientX);
      }
    };
    const up = () => {
      touchStart = null;
    };
    const keys = () => take(Number(range.value) / 100);

    const update = () => {
      scheduled = 0;
      if (taken) return;
      const box = figure.getBoundingClientRect();
      // 0 as the picture enters from below, 1 as it leaves at the top.
      const passed = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      // 40% wireframe, 20% change, 40% finished site.
      show(1 - clamp((passed - 0.4) / 0.2));
    };
    const schedule = () => {
      scheduled ||= requestAnimationFrame(update);
    };
    const byScroll = !mouse && !still;

    figure.setAttribute("data-live", "");
    if (!mouse) figure.setAttribute("data-touch", "");
    paint();
    show(START);
    frame.addEventListener("pointerdown", down);
    frame.addEventListener("pointermove", move);
    frame.addEventListener("pointerup", up);
    frame.addEventListener("pointercancel", up);
    range.addEventListener("input", keys);
    if (byScroll) {
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }

    return () => {
      cancelAnimationFrame(scheduled);
      cancelAnimationFrame(gliding);
      frame.removeEventListener("pointerdown", down);
      frame.removeEventListener("pointermove", move);
      frame.removeEventListener("pointerup", up);
      frame.removeEventListener("pointercancel", up);
      range.removeEventListener("input", keys);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      figure.removeAttribute("data-live");
      figure.removeAttribute("data-touch");
      delete figure.dataset.taken;
    };
  }, []);

  return (
    <figure ref={ref} className={className}>
      {children}
    </figure>
  );
}
