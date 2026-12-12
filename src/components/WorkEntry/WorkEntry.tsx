import type { StaticImageData } from "next/image";
import { ProjectShot } from "../ProjectShot/ProjectShot";
import { TextLink } from "../TextLink/TextLink";

export interface WorkEntryProps {
  /** Назва проєкту. */
  title: string;
  /** Статус: `Concept`, `Client work`, `Client work · Demo, in development`. Показується синім у дужках. */
  kind: string;
  /** Ніша одним словом, у дужках, сірим. */
  niche: string;
  /** Один-два рядки про те, що зроблено. */
  description: string;
  /** Чорно-білий скріншот. */
  image: StaticImageData;
  /** Скріншот у кольорі для наведення. */
  colour?: StaticImageData;
  /** Кадр для телефона. */
  mobile?: StaticImageData;
  /** Сторінка кейсу. Без неї посилання «Read the case study» не показується. */
  href?: string;
}

/** Запис про роботу на сторінці Work: скріншот, мітки статусу й ніші, назва, опис, посилання на кейс. Без рамки, на відміну від WorkCard. */
export function WorkEntry({ title, kind, niche, description, image, colour, mobile, href }: WorkEntryProps) {
  return (
    <article className="flex flex-col gap-3">
      <ProjectShot
        image={image}
        colour={colour}
        mobile={mobile}
        alt={`Screen of ${title}`}
        sizes="(width < 48rem) 100vw, 600px"
      />
      <p className="flex flex-wrap gap-3 text-caption font-mono uppercase">
        <span className="text-accent">({kind})</span>
        <span className="text-ink-muted">({niche})</span>
      </p>
      <h2 className="text-title">{title}</h2>
      <p className="text-body">{description}</p>
      {href && <TextLink href={href}>Read the case study</TextLink>}
    </article>
  );
}
