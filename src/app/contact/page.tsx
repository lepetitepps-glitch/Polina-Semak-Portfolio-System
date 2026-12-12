import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead/PageHead";
import { Photo } from "@/components/Photo/Photo";
import { RfiSection } from "../RfiSection";

import selfie from "@/assets/photos/selfie.jpg";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell me about your studio and your website. The form takes about a minute.",
};

export default function Contact() {
  return (
    <>
      <PageHead
        code="A-05"
        caption="Contact"
        title="Contact"
        intro="Tell me about your studio and your website. The form takes about a minute."
        total="02"
        media={
          <Photo
            src={selfie}
            alt="Polina Semak in a straw hat and clear glasses"
            caption="Who reads your brief"
            priority
          />
        }
      />
      <RfiSection number="02" sheet="A-05 · 02/02" variant="contact" />
    </>
  );
}
