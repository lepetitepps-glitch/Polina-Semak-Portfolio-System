import { getImageProps, type StaticImageData } from "next/image";

interface ArtImageProps {
  desktop: StaticImageData;
  /** Окремий кадр для телефона (намальований у макеті 402 px). */
  mobile?: StaticImageData;
  alt: string;
  /** Атрибут `sizes` для десктопного джерела. */
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Оптимізована картинка, що нижче 768 px міняє кадр на мобільний. */
export function ArtImage({ desktop, mobile, alt, sizes, className, priority }: ArtImageProps) {
  const common = {
    alt,
    quality: 90 as const,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : undefined,
  };
  const { props: desktopProps } = getImageProps({ ...common, src: desktop, sizes });
  const mobileProps = mobile ? getImageProps({ ...common, src: mobile, sizes: "100vw" }).props : null;

  return (
    <picture>
      {mobileProps && (
        <source media="(width < 48rem)" srcSet={mobileProps.srcSet} sizes={mobileProps.sizes} />
      )}
      {/* getImageProps дає src, srcSet, alt і розміри. */}
      <img {...desktopProps} alt={alt} className={className} />
    </picture>
  );
}
