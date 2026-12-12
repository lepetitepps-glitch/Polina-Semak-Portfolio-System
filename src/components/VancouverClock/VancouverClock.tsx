"use client";

import { useEffect, useState } from "react";

export interface VancouverClockProps {
  /** Часовий пояс (IANA), за замовчуванням Vancouver, WA. */
  timeZone?: string;
  /** Місце в підписі. */
  place?: string;
  /** `canvas` на світлому, `accent` на синьому. */
  tone?: "canvas" | "accent";
  className?: string;
}

/** Тонкий аналоговий годинник без цифр і підпис із реальним часом. Порожній на сервері, щоб не віддавати застарілий час. */
export function VancouverClock({
  timeZone = "America/Los_Angeles",
  place = "Vancouver, WA",
  tone = "canvas",
  className = "",
}: VancouverClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  const [hours, minutes] = time ? time.split(":").map(Number) : [0, 0];
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6;
  const onAccent = tone === "accent";

  return (
    <div className={`flex items-center gap-3 ${onAccent ? "text-surface" : "text-ink"} ${className}`}>
      <svg
        viewBox="0 0 44 44"
        className="size-8 shrink-0"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      >
        <circle cx="22" cy="22" r="21" />
        <path d="M22 3.2v3.2M22 37.6v3.2M3.2 22h3.2M37.6 22h3.2" />
        {time && (
          <>
            <path d="M22 22V10" transform={`rotate(${hourAngle} 22 22)`} />
            <path d="M22 22V4.6" transform={`rotate(${minuteAngle} 22 22)`} />
          </>
        )}
      </svg>
      <p className={`text-caption font-mono uppercase ${onAccent ? "text-surface" : "text-ink-muted"}`}>
        ({place} <time suppressHydrationWarning>{time ?? "--:--"}</time>)
      </p>
    </div>
  );
}
