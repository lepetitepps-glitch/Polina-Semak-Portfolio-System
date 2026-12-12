import type { Metadata } from "next";
import { Button } from "@/components/Button/Button";
import { ConceptNote } from "@/components/ConceptNote/ConceptNote";
import { Figure } from "@/components/Figure/Figure";
import { ProjectShot } from "@/components/ProjectShot/ProjectShot";
import { RowList } from "@/components/RowList/RowList";
import { Section } from "@/components/Section/Section";
import { TextLink } from "@/components/TextLink/TextLink";
import { TitleBlock } from "@/components/TitleBlock/TitleBlock";
import { clearpathDecisions } from "@/lib/site";

import hero from "@/assets/images/case-hero.jpg";
import clearpathColour from "@/assets/images/clearpath-home-colour.jpg";
import fig1 from "@/assets/images/clearpath-home.jpg";
import fig2 from "@/assets/images/case-fig2.jpg";
import fig2Colour from "@/assets/images/case-fig2-colour.jpg";
import fig3 from "@/assets/images/case-fig3.jpg";
import fig3Colour from "@/assets/images/case-fig3-colour.jpg";
import fig4 from "@/assets/images/case-fig4.jpg";
import fig4Colour from "@/assets/images/case-fig4-colour.jpg";
import fig5 from "@/assets/images/case-fig5.png";
import fig5Colour from "@/assets/images/case-fig5-colour.png";
import mobileForm from "@/assets/images/case-mobile-form.jpg";
import mobileProcess from "@/assets/images/case-mobile-process.jpg";
import mobileServe from "@/assets/images/case-mobile-serve.jpg";

export const metadata: Metadata = {
  title: "ClearPath Architecture — concept case study",
  description: "A concept website for an architecture studio in Portland, OR.",
};

const meta = [
  { term: "Type", value: "Concept project" },
  { term: "My part", value: "Page structure and design" },
  { term: "Versions", value: "Desktop 1920 px · mobile 402 px" },
];

const audiences = [
  { title: "Homeowners", text: "ADUs, remodels, dream homes — all permit-ready." },
  { title: "Developers", text: "Multi-unit and infill projects — faster paths to approval." },
  { title: "Businesses", text: "TI upgrades and build-outs — designed for business continuity." },
];

const structure = [
  "First screen",
  "Who we serve",
  "Key facts and gallery",
  "Process: feasibility in 1–2 weeks, permit package in 6–8 weeks",
  "8 numbered services, a review and a button",
  "Why us: three number cards and a button",
  "Request form",
  "Three case studies: request, constraints, solution",
  "FAQ, 7 questions",
  "Final call to action and footer",
];

const markers = [
  { x: 19.9, y: 80.5 },
  { x: 7.9, y: 44 },
  { x: 29.3, y: 11.8 },
  { x: 95.3, y: 91.7 },
].map((position, index) => ({ ...position, note: clearpathDecisions[index] }));

const screens = [
  {
    image: fig2,
    mobile: mobileServe,
    colour: fig2Colour,
    alt: "ClearPath “Who we serve” section",
    caption: "Who we serve: homeowners, developers and businesses, each on its own row.",
  },
  {
    image: fig3,
    mobile: mobileProcess,
    colour: fig3Colour,
    alt: "ClearPath process section with three steps",
    caption: "Process: three steps from the feasibility call to approval, with a button under them.",
  },
  {
    image: fig4,
    mobile: mobileForm,
    colour: fig4Colour,
    alt: "ClearPath request form section",
    caption: "Request form: name, email, phone, project type, address and a project description.",
  },
];

export default function ClearPathCase() {
  return (
    <>
      <section className="blueprint-grid bg-canvas px-4 py-section-compact text-ink md:px-8">
        <div className="mx-auto flex max-w-page flex-col gap-8">
          <TextLink href="/work" back>
            Back to Work
          </TextLink>
          <p className="flex flex-wrap gap-3 text-caption font-mono uppercase">
            <span className="font-medium text-accent">A-02.1</span>
            <span className="text-ink-muted max-md:hidden">(Case study)</span>
            <span className="text-accent">(Concept project)</span>
          </p>
          <h1 className="text-page">ClearPath Architecture</h1>
          <p className="max-w-xl text-lead">
            A concept website for an architecture studio in Portland, OR.
          </p>
          <dl className="grid gap-6 border-t border-line pt-6 md:grid-cols-3">
            {meta.map((item) => (
              <div key={item.term} className="flex flex-col gap-2">
                <dt className="text-caption font-mono uppercase text-ink-muted">{item.term}</dt>
                <dd className="text-body">{item.value}</dd>
              </div>
            ))}
          </dl>
          <ProjectShot
            image={hero}
            colour={clearpathColour}
            mobile={fig5Colour}
            alt="First screen of the ClearPath Architecture concept website"
            sizes="(width < 48rem) 100vw, 1440px"
            priority
          />
          <TitleBlock sheet="A-02.1 · 01/07" />
        </div>
      </section>

      <Section number="02" label="The task" sheet="A-02.1 · 02/07">
        <div className="grid gap-6 md:grid-cols-10">
          <h2 className="text-heading md:col-span-4">The task</h2>
          <p className="text-lead md:col-span-6">
            ClearPath Architecture is a fictional studio that sells feasibility studies and permit
            documents. The site has one job: bring the visitor to a request for a feasibility study
            or a call, with an answer within 24 hours.
          </p>
        </div>
      </Section>

      <Section number="03" label="Audience" sheet="A-02.1 · 03/07">
        <h2 className="text-heading">Who it is for</h2>
        <RowList items={audiences} />
      </Section>

      <Section number="04" label="What I did" sheet="A-02.1 · 04/07">
        <div className="grid gap-8 md:grid-cols-10">
          <div className="flex flex-col gap-6 md:col-span-4">
            <h2 className="text-heading">What I did</h2>
            <p className="text-body">
              I designed the page structure, a desktop version at 1920 px and a separate mobile
              version at 402 px. The page runs in this order:
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-6">
            <p className="text-caption font-mono uppercase text-ink-muted max-md:hidden">
              (Legend · page structure, top to bottom)
            </p>
            <ol className="flex flex-col">
              {structure.map((item, index) => (
                <li key={item} className="flex gap-6 border-t border-line py-3 last:border-b">
                  <span className="text-caption font-mono font-medium text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-small">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section number="05" label="Drawings" sheet="A-02.1 · 05/07">
        <h2 className="text-heading">How it looks</h2>
        <Figure
          number={1}
          hideOnMobile
          caption="First screen: one promise, “from idea to approved permit”, and the feasibility button above the fold. Markers 1–4 are my decisions: point at one to read it."
        >
          <ProjectShot
            image={fig1}
            colour={clearpathColour}
            alt="ClearPath first screen with four numbered decisions"
            markers={markers}
            dimensionTop="1920"
            dimensionSide="FIRST SCREEN"
          />
        </Figure>
        {screens.map((screen, index) => (
          <Figure key={screen.caption} number={index + 2} mobileNumber={index + 1} caption={screen.caption}>
            <ProjectShot image={screen.image} colour={screen.colour} mobile={screen.mobile} alt={screen.alt} />
          </Figure>
        ))}
        <Figure number={5} hideOnMobile caption="A separate mobile version at 402 px, not a squeezed desktop.">
          <div className="w-full md:w-1/3">
            <ProjectShot image={fig5} colour={fig5Colour} alt="ClearPath mobile first screen" sizes="(width < 48rem) 100vw, 400px" />
          </div>
        </Figure>
      </Section>

      <Section number="06" label="Reasoning" sheet="A-02.1 · 06/07">
        <div className="grid gap-6 md:grid-cols-10">
          <h2 className="text-heading md:col-span-4">Why the sections go this way</h2>
          <p className="text-lead text-accent md:col-span-6">
            Each section answers the next question a visitor would ask, so we warm them up slowly.
            We ask for action at the end, and the first-screen button is there for those who are
            ready sooner.
          </p>
        </div>
      </Section>

      <Section number="07" label="Next" sheet="A-02.1 · 07/07">
        <ConceptNote>
          This is a concept project. The numbers in the design (98%, $15k, 200+ permits) and the
          owner review belong to the fictional client ClearPath, not to real results.
        </ConceptNote>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="text-title">Want a site like this for your studio?</p>
          <Button href="/contact#rfi" size="lg" arrow fullWidthOnMobile>
            Start a project brief
          </Button>
        </div>
        <TextLink href="/work" back>
          Back to Work
        </TextLink>
      </Section>
    </>
  );
}
