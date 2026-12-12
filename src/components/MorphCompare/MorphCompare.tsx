import Image, { type StaticImageData } from "next/image";
import { ArtImage } from "../ProjectShot/ArtImage";
import { MorphStages } from "./MorphStages";
import "./MorphCompare.css";

export interface MorphCompareProps {
  /** Верхня смуга каркаса (меню). */
  wireframeTop: StaticImageData;
  /** Основна частина каркаса. */
  wireframeMain: StaticImageData;
  /** Готовий перший екран. */
  site: StaticImageData;
  /** Кадр готового екрана для телефона. */
  siteMobile?: StaticImageData;
  /** Опис для читача екрана. */
  alt: string;
  /** Підписи двох етапів. */
  labels?: [string, string];
  /** Рукописна примітка над картинкою (лише на комп'ютері). */
  note?: string;
}

const sizes = "(width < 48rem) 100vw, 830px";

/**
 * Один перший екран у двох етапах: каркас і готовий сайт.
 * Мишею проводять лінію (або стрілками на клавіатурі); на телефоні зміна відбувається
 * посеред прокрутки, поки палець не візьме лінію. Без ефекту (reduce motion) етапи ділять кадр навпіл.
 */
export function MorphCompare({
  wireframeTop,
  wireframeMain,
  site,
  siteMobile,
  alt,
  labels = ["A · Wireframe", "B · Site"],
  note = "wireframe → site",
}: MorphCompareProps) {
  return (
    <MorphStages className="w-full max-w-4xl self-end">
      {note && (
        <p className="mb-2 ml-auto w-fit font-hand text-hand text-accent max-md:hidden" aria-hidden="true" data-draw="">
          {note}
        </p>
      )}
      <div className="morph">
        <div className="morph-wire" aria-hidden="true">
          <Image src={wireframeTop} alt="" sizes={sizes} />
          <Image src={wireframeMain} alt="" sizes={sizes} />
        </div>
        <div className="morph-site">
          <ArtImage desktop={site} mobile={siteMobile} alt={alt} sizes={sizes} />
        </div>
        <span className="morph-divider" aria-hidden="true" />
        <span className="morph-hint text-caption font-mono uppercase" aria-hidden="true">
          <span className="morph-with-mouse">(Move across)</span>
          <span className="morph-with-finger">(Swipe across)</span>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="98"
          className="morph-range"
          aria-label="Change the wireframe into the finished site"
        />
      </div>
      <figcaption className="morph-labels mt-3 grid grid-cols-2 gap-2 text-caption font-mono uppercase">
        <span>{labels[0]}</span>
        <span>{labels[1]}</span>
      </figcaption>
    </MorphStages>
  );
}
