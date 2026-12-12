"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { startSand } from "./sandWave";

export interface SandTitleProps {
  /** Текст заголовка. */
  children: ReactNode;
  /** Додатковий клас (розмір тексту, колір). */
  className?: string;
}

/** Колір тексту заголовка (`rgb(r g b)` або `rgb(r, g, b)`) у частках від 1. */
function readColour(element: HTMLElement): [number, number, number] {
  const channels = getComputedStyle(element).color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  return channels?.length === 3
    ? [channels[0] / 255, channels[1] / 255, channels[2] / 255]
    : [1, 1, 1];
}

/**
 * Заголовок із піску: пориви вітру в випадкових місцях зносять дрібні зерна з країв літер,
 * а потім вони осідають назад. Текст лишається справжнім (його можна виділити й прочитати
 * з екрана); якщо ефект не може працювати (немає WebGL, «зменшити рух»), заголовок просто суцільний.
 * Колір зерен береться з кольору самого заголовка.
 */
export function SandTitle({ children, className = "" }: SandTitleProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const text = textRef.current;
    const canvas = canvasRef.current;
    if (!title || !text || !canvas) return;
    return startSand(title, text, canvas, readColour(title));
  }, []);

  return (
    <h1 ref={titleRef} className={`group/sand relative ${className}`}>
      <span ref={textRef} className="block group-data-[live]/sand:text-transparent">
        {children}
      </span>
      {/* Полотно більше за заголовок на 96 px з кожного боку, щоб зерна виходили за літери. */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute group-data-[live]/sand:visible"
        style={{ top: -96, left: -96, width: "calc(100% + 192px)", height: "calc(100% + 192px)" }}
      />
    </h1>
  );
}
