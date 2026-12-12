"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../Button/Button";
import { Arrow } from "../Button/Arrow";
import { FormField } from "../FormField/FormField";
import { TextLink } from "../TextLink/TextLink";

export interface ContactFormProps {
  /** Куди відправляти форму (POST, JSON). */
  endpoint?: string;
  /** Пошта для запасного листа, якщо форма не відправилась. */
  email: string;
  /** Термін відповіді: `1 day`. */
  replyTime: string;
  /** Коли можна взяти новий проєкт: `January 2027`. */
  nextOpening: string;
  /** Додати необов'язкове поле «поточний сайт» (на сторінці Contact). */
  withWebsite?: boolean;
  /** Одразу показати повідомлення після відправки (для перегляду). */
  sent?: boolean;
  /** Куди веде посилання після відправки. */
  afterSentHref?: string;
}

type Status = "idle" | "sending" | "sent" | "failed";

/**
 * Форма заявки на синьому фоні: підписи mono, поля із межею `surface`, світла кнопка.
 * Після відправки замість форми з'являється подяка, а не порожня сторінка.
 * Якщо відправка не вдалась, текст не втрачається: пропонуємо той самий лист поштою.
 */
export function ContactForm({
  endpoint = "/api/contact",
  email,
  replyTime,
  nextOpening,
  withWebsite = false,
  sent = false,
  afterSentHref = "/work/clearpath",
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>(sent ? "sent" : "idle");
  const [fallback, setFallback] = useState("");
  const sentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent" && !sent) sentRef.current?.focus();
  }, [status, sent]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
    } catch {
      const body = [data.message, "", data.name, data.email, data.website]
        .filter((line) => line !== undefined)
        .join("\n");
      setFallback(
        `mailto:${email}?subject=${encodeURIComponent("RFI: my website")}&body=${encodeURIComponent(body)}`,
      );
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="flex flex-col gap-6 outline-none">
        <p className="text-caption font-mono uppercase">(RFI received)</p>
        <p className="text-heading">
          Thank you.
          <br />
          I&apos;ll reply by tomorrow.
        </p>
        <p className="text-body">Your brief is on my desk. Talk soon.</p>
        <p className="font-hand text-hand">Polina</p>
        <TextLink href={afterSentHref} tone="accent">
          While you wait, see the ClearPath case study
        </TextLink>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={submit}>
      <ul
        aria-hidden="true"
        className="flex flex-wrap self-start border border-surface text-caption font-mono uppercase"
      >
        {["RFI", "To: P. Semak", "Re: your website", `Reply: ${replyTime}`].map((item, index) => (
          <li key={item} className={`px-3 py-2 ${index > 0 ? "border-l border-surface" : ""}`}>
            {item}
          </li>
        ))}
      </ul>
      <FormField tone="accent" label="01 · From" name="name" autoComplete="name" placeholder="Your name" required maxLength={120} />
      <FormField tone="accent" label="02 · Reply to" name="email" type="email" autoComplete="email" placeholder="you@studio.com" required maxLength={200} />
      <FormField tone="accent" multiline label="03 · Query" name="message" placeholder="A few words about your project" required maxLength={4000} />
      {withWebsite && (
        <FormField tone="accent" label="04 · Current website (optional)" name="website" autoComplete="url" placeholder="yourstudio.com" maxLength={200} />
      )}
      {/* Приховане від людей поле: його заповнюють боти. */}
      <input name="company" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <Button type="submit" variant="inverse" arrow fullWidthOnMobile disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Start a project brief"}
      </Button>
      <p role="alert" className="text-small text-danger-on-accent">
        {status === "failed" && (
          <>
            The form could not send this.{" "}
            <a href={fallback} className="inline-flex items-center gap-2 underline underline-offset-4 outline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-surface">
              Send it as an email instead <Arrow />
            </a>
          </>
        )}
      </p>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-caption font-mono uppercase">
        <p>(Taking 1 project at a time)</p>
        <p>(Next opening: {nextOpening})</p>
      </div>
    </form>
  );
}
