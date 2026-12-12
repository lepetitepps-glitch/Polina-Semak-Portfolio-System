import type { Metadata } from "next";
import { Button } from "@/components/Button/Button";
import { PackageCard } from "@/components/PackageCard/PackageCard";
import { PageHead } from "@/components/PageHead/PageHead";
import { Photo } from "@/components/Photo/Photo";
import { ProcessSteps } from "@/components/ProcessSteps/ProcessSteps";
import { RowList } from "@/components/RowList/RowList";
import { Section } from "@/components/Section/Section";
import { packages, processSteps } from "@/lib/site";

import hudsonYards from "@/assets/photos/hudson-yards.jpg";

export const metadata: Metadata = {
  title: "Services",
  description: "New websites and redesigns for architecture studios. Four packages, priced up front.",
};

const redesign = [
  {
    title: "Complete redesign",
    text: "New structure and new content. Priced the same as a new website.",
  },
  {
    title: "Visual refresh",
    text: "A new look for your existing content, at 30% less. I rarely recommend it: what goes on the site, and how, is what makes it work.",
  },
  { title: "Minor edits", text: "Small changes fall outside the projects I take on." },
];

export default function Services() {
  return (
    <>
      <PageHead
        code="A-03"
        caption="Services · 4 packages"
        title="Services"
        intro="New websites and redesigns for architecture studios. Four packages, priced up front."
        total="05"
        media={
          <Photo
            src={hudsonYards}
            alt="Towers and the quilted facade of The Shed at Hudson Yards"
            caption="Hudson Yards, New York"
            priority
          />
        }
      />

      <Section number="02" label="Packages" sheet="A-03 · 02/05">
        <h2 className="text-heading">New website</h2>
        <ol className="grid gap-6 md:grid-cols-2">
          {packages.map((item, index) => (
            <li key={item.name}>
              <PackageCard
                number={String(index + 1).padStart(2, "0")}
                name={item.name}
                price={item.price}
                rows={[
                  { label: "Included", text: item.included },
                  { label: "You get", text: "A refined, fully working website, ready to launch." },
                  { label: "Time", text: item.time },
                  { label: "Starts with", text: "A conversation about your goals and challenges." },
                ]}
              />
            </li>
          ))}
        </ol>
        <p className="text-small">
          Prices are starting points and scale with the scope of work: for example, from $2,500 for
          one page, $4,000 for three and $4,500 for five. Animation is priced the same way.
        </p>
      </Section>

      <Section number="03" label="Redesign" sheet="A-03 · 03/05">
        <div className="flex flex-col gap-3">
          <h2 className="text-heading">Redesign</h2>
          <p className="text-lead">The price depends on how deep the change goes.</p>
        </div>
        <RowList items={redesign} />
      </Section>

      <Section number="04" label="Process" sheet="A-03 · 04/05">
        <h2 className="text-heading">How I work</h2>
        <ProcessSteps steps={processSteps} />
      </Section>

      <Section number="05" label="Next" sheet="A-03 · 05/05">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-heading">Not sure which package fits?</h2>
            <p className="text-lead">
              Send a short RFI. We&apos;ll start with a conversation and find the right fit together.
            </p>
          </div>
          <Button href="/contact#rfi" size="lg" arrow fullWidthOnMobile>
            Start a project brief
          </Button>
        </div>
      </Section>
    </>
  );
}
