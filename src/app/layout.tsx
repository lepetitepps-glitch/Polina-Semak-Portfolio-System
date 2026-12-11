import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Polina Semak",
  description: "Websites for architecture studios.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
