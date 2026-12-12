import type { Metadata } from "next";
import { Button } from "@/components/Button/Button";
import { PageHead } from "@/components/PageHead/PageHead";
import { Section } from "@/components/Section/Section";
import { WorkEntry, type WorkEntryProps } from "@/components/WorkEntry/WorkEntry";

import clearpath from "@/assets/images/work-clearpath.jpg";
import clearpathColour from "@/assets/images/clearpath-home-colour.jpg";
import corelogix from "@/assets/images/work-corelogix.jpg";
import corelogixColour from "@/assets/images/corelogix-home-colour.jpg";
import clearpathMobile from "@/assets/images/case-fig5-colour.png";
import corelogixMobile from "@/assets/images/corelogix-mobile.png";
import tustan from "@/assets/images/work-tustan.jpg";
import tustanApp from "@/assets/images/work-tustan-app.jpg";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites and one web app, each marked as a concept or as client work.",
};

const projects: WorkEntryProps[] = [
  {
    title: "ClearPath Architecture",
    kind: "Concept",
    niche: "Architecture",
    description:
      "A concept site for an architecture studio, built as a path to a feasibility study request.",
    image: clearpath,
    colour: clearpathColour,
    mobile: clearpathMobile,
    href: "/work/clearpath",
  },
  {
    title: "Core Logix",
    kind: "Concept",
    niche: "Building materials",
    description:
      "A site that is easy to use and bold enough that a building materials supplier stands out and gets remembered.",
    image: corelogix,
    colour: corelogixColour,
    mobile: corelogixMobile,
  },
  {
    title: "Tustan Locksmith",
    kind: "Client work",
    niche: "Service company",
    description: "Website redesign. The client reported ~20% more inquiries through the website form.",
    image: tustan,
  },
  {
    title: "Tustan Locksmith web app",
    kind: "Client work · Demo, in development",
    niche: "Web app",
    description:
      "Structure, design and every button of a key-programming tool for locksmiths, designed to save time.",
    image: tustanApp,
  },
];

export default function Work() {
  return (
    <>
      <PageHead
        code="A-02"
        caption="Work · 4 projects"
        title="Work"
        intro="Websites and one web app. Each project is marked as a concept or as client work."
        total="02"
      />
      <Section number="02" label="Projects" sheet="A-02 · 02/02">
        <ul className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.title}>
              <WorkEntry {...project} />
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
          <p className="text-title">Want your studio&apos;s projects shown this way?</p>
          <Button href="/contact#rfi" size="lg" arrow fullWidthOnMobile>
            Start a project brief
          </Button>
        </div>
      </Section>
    </>
  );
}
