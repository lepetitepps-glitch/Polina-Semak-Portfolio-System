import { Reveal } from "./Reveal";
import { ScrollColour } from "./ScrollColour";

/**
 * Невидимий компонент: вмикає ефекти прокрутки для всієї сторінки. Ставиться один раз у layout.
 * Працює за позначками на елементах: `data-reveal-group` (діти збираються з піску), `data-still`
 * (ніколи не чекає), `data-draw` (рукопис пишеться), `data-focus` (картинка відступає, коли її проминули),
 * `data-scroll-colour` (колір на телефоні, поки елемент у середині екрана).
 */
export function ScrollEffects() {
  return (
    <>
      <Reveal />
      <ScrollColour />
    </>
  );
}
