import { site } from "@/lib/site";

const limits = { name: 120, email: 200, message: 4000, website: 200 } as const;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Приманка для ботів: вдаємо успіх, щоб вони нічого не дізналися.
  if (body?.company) return Response.json({ ok: true });

  const field = (key: keyof typeof limits) => {
    const value = body?.[key];
    return typeof value === "string" ? value.trim().slice(0, limits[key]) : "";
  };
  const name = field("name").replace(/[\r\n]+/g, " ");
  const email = field("email");
  const message = field("message");
  const website = field("website");

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Без поштового сервісу форма має помилитись явно: заявка не губиться мовчки,
    // а відвідувач бачить запасний лист поштою.
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || site.email],
      reply_to: email,
      subject: `RFI from ${name}`,
      text: `${message}\n\nFrom: ${name}\nReply to: ${email}\nCurrent website: ${website || "-"}`,
    }),
  });

  if (!response.ok) {
    console.error("Contact form: Resend answered", response.status, await response.text());
    return Response.json({ error: "delivery" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
