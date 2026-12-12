import type { Metadata } from "next";
import { Button } from "@/components/Button/Button";
import { PageHead } from "@/components/PageHead/PageHead";
import { Photo } from "@/components/Photo/Photo";
import { Section } from "@/components/Section/Section";
import { VancouverClock } from "@/components/VancouverClock/VancouverClock";
import { aboutText, site } from "@/lib/site";

import gallery from "@/assets/photos/gallery.jpg";
import littleIsland from "@/assets/photos/little-island.jpg";
import vancouver from "@/assets/photos/vancouver.jpg";

export const metadata: Metadata = {
  title: "About",
  description: "A web designer for architecture studios, based in Vancouver, WA.",
};

export default function About() {
  return (
    <>
      <PageHead
        code="A-04"
        caption="About"
        title="About"
        intro="A web designer for architecture studios, based in Vancouver, WA."
        total="02"
      />
      <Section number="02" label="About" sheet="A-04 · 02/02">
        <div className="grid gap-8 md:grid-cols-10">
          <Photo
            src={gallery}
            alt="Polina Semak in a New York gallery, between two abstract paintings"
            className="md:col-span-4"
            priority
          />
          <div className="flex flex-col gap-6 md:col-span-6">
            <h2 className="text-heading">About me</h2>
            <p className="text-lead">{aboutText}</p>
            <p className="text-lead">
              I also design web apps, for example a key-programming tool for locksmiths.
            </p>
            <p className="font-hand text-hand text-accent">Polina</p>
            <VancouverClock timeZone={site.timeZone} />
            <p className="border-t border-line pt-3 text-caption font-mono uppercase text-ink-muted">
              (I take projects under my own name and collaborate with Semak Agency)
            </p>
            <Button href="/contact#rfi" size="lg" arrow fullWidthOnMobile>
              Start a project brief
            </Button>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Photo
            src={vancouver}
            alt="Polina in a suede jacket in front of a red brick building with a cupola"
            caption="Vancouver, WA · home"
          />
          <Photo
            src={littleIsland}
            alt="Polina on a boardwalk next to Little Island in New York, wearing a wristwatch"
            caption="Little Island, New York · yes, the watch has hands"
          />
        </div>
      </Section>
    </>
  );
}
