import type { Metadata } from "next";
import { RfiSection } from "../../RfiSection";

export const metadata: Metadata = {
  title: "Request received",
  robots: { index: false },
};

/** Кадр «після відправки» на власній адресі, щоб його можна було переглянути без відправки форми. */
export default function Sent() {
  return <RfiSection number="02" sheet="A-05 · 02/02" variant="contact" sent />;
}
