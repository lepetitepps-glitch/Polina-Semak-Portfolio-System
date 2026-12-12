"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { nav, site } from "@/lib/site";

/** Шапка, що знає поточну сторінку: активний пункт, якір чи сторінка для кнопки, синє тло над першим екраном Home. */
export function SiteHeaderConnected() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const formHref = onHome || pathname.startsWith("/contact") ? "#rfi" : "/contact#rfi";
  const active = nav.find((item) => item.href !== "/" && pathname.startsWith(item.href));
  return (
    <SiteHeader
      name={site.name}
      items={nav.map((item) => ({ ...item, mobileOnly: item.href === "/" }))}
      activeHref={active?.href}
      ctaLabel="Let’s talk about your website"
      ctaHref={formHref}
      tone={onHome ? "accent" : "canvas"}
    />
  );
}
