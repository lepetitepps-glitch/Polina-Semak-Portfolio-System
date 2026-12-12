import Image, { type StaticImageData } from "next/image";

export interface PhotoProps {
  src: StaticImageData;
  /** Опис фото для читача екрана. */
  alt: string;
  /** Підпис під фото, пишеться без дужок. */
  caption?: string;
  /** Атрибут `sizes` для next/image. */
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** Особисте фото: чорно-біле, колір повертається при наведенні (на телефоні, коли фото проходить середину екрана). Підпис mono під ним. */
export function Photo({
  src,
  alt,
  caption,
  sizes = "(width < 48rem) 100vw, 600px",
  priority = false,
  className = "",
}: PhotoProps) {
  return (
    <figure className={`flex flex-col gap-2 ${className}`}>
      <div
        data-scroll-colour=""
        data-focus=""
        className="group/photo aspect-portrait w-full overflow-hidden border border-line bg-surface"
      >
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          className="h-full w-full object-cover grayscale transition duration-300 hover:grayscale-0 group-data-[lit]/photo:grayscale-0 motion-reduce:transition-none"
        />
      </div>
      {caption && (
        <figcaption className="text-caption font-mono uppercase text-ink-muted">
          ({caption})
        </figcaption>
      )}
    </figure>
  );
}
