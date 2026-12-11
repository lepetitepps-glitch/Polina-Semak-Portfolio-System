import { useEffect, useState } from "react";

/**
 * Показує значення токена, прочитане з @theme під час роботи сторінки.
 * Значень у коді немає: змінюється @theme, змінюється й сторінка.
 * На вузькому екрані (Viewport у тулбарі Storybook) значення оновлюються самі.
 */
export function TokenValue({ names, joiner = " / " }: { names: string[]; joiner?: string }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement);
      setValue(
        names
          .map((name) => style.getPropertyValue(name).trim())
          .filter(Boolean)
          .join(joiner),
      );
    };
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, [names, joiner]);

  return <span>{value || "—"}</span>;
}

/** Показує шрифт, який реально застосовано до елемента-зразка. */
export function FontValue({ targetId }: { targetId: string }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const read = () => {
      const el = document.getElementById(targetId);
      if (el) setValue(getComputedStyle(el).fontFamily);
    };
    read();
    // Шрифти підвантажуються пізніше за першу відмальовку: перечитуємо, коли вони готові.
    document.fonts.ready.then(read);
  }, [targetId]);

  return <span>{value || "—"}</span>;
}
