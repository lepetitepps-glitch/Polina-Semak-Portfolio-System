import type { Metadata } from "next";
import { ScrollEffects } from "@/components/ScrollEffects/ScrollEffects";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { nav, site } from "@/lib/site";
import { fontVariables } from "./fonts";
import { SiteHeaderConnected } from "./SiteHeaderConnected";
import "./globals.css";

export const metadata: Metadata = {
  title: "Polina Semak — Websites for architecture studios",
  description: "Websites for architecture studios.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-canvas font-sans text-ink">
        <SiteHeaderConnected />
        <main>{children}</main>
        <SiteFooter name={site.name} items={nav} place="Vancouver, WA" year={site.year} />
        {/* Після вмісту, щоб ефекти стартували, коли сторінка вже гідрована. */}
        <ScrollEffects />
      </body>
    </html>
  );
}
