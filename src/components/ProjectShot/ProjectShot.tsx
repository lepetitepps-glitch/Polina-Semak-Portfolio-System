import type { StaticImageData } from "next/image";
import { CalloutMarker } from "../CalloutMarker/CalloutMarker";
import { ArtImage } from "./ArtImage";
import { Loupe } from "./Loupe";

export interface ShotMarker {
  /** Положення лівого верхнього кута мітки, у % від ширини скріншота. */
  x: number;
  /** Положення лівого верхнього кута мітки, у % від висоти скріншота. */
  y: number;
  /** Рішення, яке показується при наведенні чи фокусі. */
  note: string;
}

export interface ProjectShotProps {
  /** Чорно-білий скріншот із зерном. */
  image: StaticImageData;
  /** Той самий екран у кольорі: з'являється при наведенні чи фокусі. */
  colour?: StaticImageData;
  /** Окремий кадр для телефона (нижче 768 px), у кольорі: на телефоні його робимо чорно-білим, колір повертається, коли екран проходить середину. */
  mobile?: StaticImageData;
  /** Опис екрана для читача екрана. */
  alt: string;
  /** Атрибут `sizes` для next/image. */
  sizes?: string;
  /** Пронумеровані мітки рішень поверх скріншота. */
  markers?: readonly ShotMarker[];
  /** Розмірна лінія над скріншотом із підписом (`1920`). Лише від 768 px. */
  dimensionTop?: string;
  /** Розмірна лінія праворуч із підписом (`FIRST SCREEN`). Лише від 1280 px. */
  dimensionSide?: string;
  /** Скріншот можна сфокусувати клавішею Tab, щоб побачити колір і мітки. */
  focusable?: boolean;
  /** Лупа за мишею (лише коли є `colour`, на комп'ютері з мишею). */
  loupe?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Скріншот роботи: чорно-білий із зерном, колір повертається при наведенні чи фокусі.
 * Мітки рішень з'являються разом із кольором; кожна показує своє рішення.
 */
export function ProjectShot({
  image,
  colour,
  mobile,
  alt,
  sizes = "(width < 48rem) 100vw, 1200px",
  markers,
  dimensionTop,
  dimensionSide,
  focusable = true,
  loupe = true,
  priority = false,
  className = "",
}: ProjectShotProps) {
  const interactive = focusable && Boolean(colour || markers);
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {dimensionTop && (
        <div
          aria-hidden="true"
          className="hidden items-center gap-2 text-caption font-mono font-medium text-accent md:flex"
        >
          <span className="h-3 border-l border-accent" />
          <span className="flex-1 border-t border-accent" />
          <span>{dimensionTop}</span>
          <span className="flex-1 border-t border-accent" />
          <span className="h-3 border-l border-accent" />
        </div>
      )}
      <div
        tabIndex={interactive ? 0 : undefined}
        data-scroll-colour={colour || mobile ? "" : undefined}
        data-focus=""
        className="group/shot relative border border-line bg-surface outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
      >
        <ArtImage
          desktop={image}
          mobile={mobile}
          alt={alt}
          sizes={sizes}
          priority={priority}
          className={`block h-auto w-full ${mobile ? "max-md:grayscale" : ""}`}
        />
        {(colour || mobile) && (
          <div className={`absolute inset-0 opacity-0 ${colour ? "" : "md:hidden"} transition-opacity duration-300 group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100 group-data-[lit]/shot:opacity-100 motion-reduce:transition-none`}>
            <ArtImage
              desktop={colour ?? image}
              mobile={mobile}
              alt=""
              sizes={sizes}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        {colour && loupe && <Loupe />}
        {markers?.map((marker, index) => (
          <span
            key={marker.note}
            data-marker={index + 1}
            tabIndex={interactive ? 0 : undefined}
            className="group/marker absolute opacity-0 outline-offset-2 transition-opacity group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100 group-focus-within/shot:opacity-100 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ink motion-reduce:transition-none"
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
          >
            <CalloutMarker number={index + 1} />
            <span
              role="tooltip"
              className={`pointer-events-none absolute top-full z-10 mt-2 hidden w-64 border border-line bg-surface p-3 text-small text-ink group-hover/marker:block group-focus-visible/marker:block ${marker.x > 50 ? "right-0" : "left-0"}`}
            >
              {marker.note}
            </span>
          </span>
        ))}
        {markers && interactive && (
          <span
            aria-hidden="true"
            data-hint=""
            className="absolute right-3 bottom-3 hidden text-caption font-mono uppercase text-ink-muted group-hover/shot:hidden md:block"
          >
            (Hover: my decisions 1–{markers.length})
          </span>
        )}
        {dimensionSide && (
          <div
            aria-hidden="true"
            className="absolute top-0 -right-8 hidden h-full items-center gap-2 text-caption font-mono font-medium text-accent writing-vertical-rl xl:flex"
          >
            <span className="w-3 border-t border-accent" />
            <span className="flex-1 border-l border-accent" />
            <span>{dimensionSide}</span>
            <span className="flex-1 border-l border-accent" />
            <span className="w-3 border-t border-accent" />
          </div>
        )}
      </div>
    </div>
  );
}
