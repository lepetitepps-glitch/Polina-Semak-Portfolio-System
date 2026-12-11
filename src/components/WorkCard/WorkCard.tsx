import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: одне-два речення. */
  description: string;
  /** Куди веде картка (сторінка кейсу). */
  href: string;
  /** Обкладинка, імпортована з теки assets. */
  image: StaticImageData;
  /** Опис обкладинки для читача екрана. Порожній, якщо картинка лише прикраса. */
  imageAlt?: string;
  /** Додатковий клас для зовнішнього елемента. */
  className?: string;
}

/**
 * Клікабельна картка роботи: обкладинка, назва, короткий опис.
 * Уся картка є одним посиланням.
 */
export function WorkCard({
  title,
  description,
  href,
  image,
  imageAlt = "",
  className = "",
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className={`flex w-full flex-col border border-line bg-surface rounded-card text-ink outline-offset-2 hover:border-ink focus-visible:outline-2 focus-visible:outline-ink ${className}`}
    >
      <div className="relative aspect-cover w-full overflow-hidden rounded-card">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(width < 48rem) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-title font-sans">{title}</h3>
        <p className="text-small text-ink-muted font-sans">{description}</p>
      </div>
    </Link>
  );
}
