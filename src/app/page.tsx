import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { CalloutMarker } from "@/components/CalloutMarker/CalloutMarker";
import { Photo } from "@/components/Photo/Photo";
import { ProcessSteps } from "@/components/ProcessSteps/ProcessSteps";
import { ProjectShot } from "@/components/ProjectShot/ProjectShot";
import { ProofNumber } from "@/components/ProofNumber/ProofNumber";
import { MorphCompare } from "@/components/MorphCompare/MorphCompare";
import { RowList } from "@/components/RowList/RowList";
import { SandTitle } from "@/components/SandTitle/SandTitle";
import { Section } from "@/components/Section/Section";
import { TextLink } from "@/components/TextLink/TextLink";
import { TitleBlock } from "@/components/TitleBlock/TitleBlock";
import { VancouverClock } from "@/components/VancouverClock/VancouverClock";
import { aboutText, clearpathDecisions, packages, processSteps, site, testimonials } from "@/lib/site";
import { RfiSection } from "./RfiSection";

import clearpath from "@/assets/images/clearpath-home.jpg";
import clearpathColour from "@/assets/images/clearpath-home-colour.jpg";
import corelogix from "@/assets/images/corelogix-home.jpg";
import corelogixColour from "@/assets/images/corelogix-home-colour.jpg";
import corelogixMobile from "@/assets/images/corelogix-mobile.png";
import clearpathMobile from "@/assets/images/case-fig5-colour.png";
import siteScreen from "@/assets/images/hero-site.jpg";
import siteScreenMobile from "@/assets/images/hero-site-mobile.jpg";
import wireMain from "@/assets/images/wireframe-main.png";
import wireNav from "@/assets/images/wireframe-nav.png";
import gallery from "@/assets/photos/gallery.jpg";
import facade from "@/assets/photos/highline-facade.jpg";
import heroPhoto from "@/assets/photos/hero-highline.jpg";
import shed from "@/assets/photos/shed.jpg";
import waterfront from "@/assets/photos/waterfront.jpg";

/** Де стоїть кожна мітка на скріншоті: лівий верхній кут, у %. */
const clearpathMarkers = [
  { x: 19.9, y: 80.5 },
  { x: 7.9, y: 44 },
  { x: 29.3, y: 11.8 },
  { x: 95.3, y: 91.7 },
].map((position, index) => ({ ...position, note: clearpathDecisions[index] }));

const problems = [
  {
    title: "Text without hierarchy",
    text: "Long, plain-looking text that only very motivated visitors will read to the end.",
  },
  {
    title: "No clear path",
    text: "Projects run together without separate blocks, so it is easy to get lost on the site.",
  },
  {
    title: "No way to inquire on the home page",
    text: "The home page has no form and no request button.",
  },
  { title: "Weak mobile version", text: "The site is not adapted well for a phone." },
];

const fieldNotes = [
  {
    src: facade,
    alt: "Curved steel and glass facade seen from the High Line",
    caption: "High Line · the facade does the talking",
  },
  {
    src: shed,
    alt: "The quilted shell of The Shed between two towers",
    caption: "The Shed · a building in a puffer jacket",
  },
  {
    src: waterfront,
    alt: "Polina at a waterfront railing with the Jersey City skyline behind her",
    caption: "Across the Hudson · taking it all in",
  },
];

export default function Home() {
  return (
    <>
      {/* 01 Перший екран: синій, із сіткою. Єдина суцільно синя секція разом із заявкою внизу. */}
      <section className="overflow-x-clip blueprint-grid-on-accent bg-accent px-4 py-section text-surface md:px-8">
        <div className="mx-auto flex max-w-page flex-col gap-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="flex flex-col gap-6 md:col-span-7">
              <div className="flex flex-wrap items-center gap-6">
                <p className="flex gap-3 text-caption font-mono uppercase">
                  <span className="font-medium">01</span>
                  <span>(Portfolio {site.year})</span>
                </p>
                <VancouverClock tone="accent" timeZone={site.timeZone} />
              </div>
              <SandTitle className="text-display xs:text-display-sm sm:text-display-md md:text-display-fluid">
                Great architecture <br className="max-md:hidden" />
                deserves a website <br className="max-md:hidden" />
                that proves it
              </SandTitle>
              <p className="max-w-md text-body">
                I design websites for architecture studios, so every project is presented with care
                and the right clients get in touch.
              </p>
              <Button href="#rfi" variant="inverse" size="lg" arrow fullWidthOnMobile>
                Let’s talk about your website
              </Button>
            </div>
            <div className="flex flex-col gap-3 md:col-span-5">
              <p className="font-hand text-hand" aria-hidden="true" data-write="load">
                hi, it’s me →
              </p>
              <div className="aspect-portrait w-full overflow-hidden border border-surface">
                <Image
                  src={heroPhoto}
                  alt="Polina Semak in a straw hat and clear glasses, with a curved New York building behind her"
                  sizes="(width < 48rem) 100vw, 570px"
                  priority
                  className="h-full w-full object-cover grayscale transition duration-300 hover:grayscale-0 motion-reduce:transition-none"
                />
              </div>
              <p className="text-caption font-mono uppercase">
                (New York · behind me: Zaha Hadid, 520 W 28th)
              </p>
            </div>
          </div>
          <TitleBlock sheet="A-01 · 01/10" tone="accent" />
        </div>
      </section>

      <Section number="02" label="Proof" sheet="A-01 · 02/10">
        <ProofNumber
          value="~20%"
          title="more inquiries reported by Tustan Locksmith after my redesign"
          note="Client work · service company · inquiries through the website form"
        />
      </Section>

      <Section id="cases" number="03" label="Work" sheet="A-01 · 03/10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-heading">ClearPath Architecture</h2>
          <p className="flex flex-wrap gap-3 text-caption font-mono uppercase">
            <span className="text-accent">(Concept project)</span>
            <span className="text-ink-muted max-md:hidden">(Architecture studio website)</span>
          </p>
        </div>
        <ProjectShot
          image={clearpath}
          colour={clearpathColour}
          mobile={clearpathMobile}
          alt="First screen of the ClearPath Architecture concept website"
          markers={clearpathMarkers}
          dimensionTop="1920"
          dimensionSide="FIRST SCREEN"
          priority
        />
        <div className="grid gap-8 md:grid-cols-10">
          <div className="flex flex-col gap-3 md:col-span-4">
            <h3 className="text-caption font-mono uppercase text-ink-muted">(The task)</h3>
            <p className="text-body">
              A concept site for an architecture studio that sells feasibility studies and permit
              documents. The site has one job: bring the visitor to a request for a feasibility
              study or a call.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-6">
            <h3 className="text-caption font-mono uppercase text-ink-muted">(My decisions)</h3>
            <ol className="flex flex-col gap-3">
              {clearpathDecisions.map((decision, index) => (
                <li key={decision} data-decision={index + 1} className="flex items-start gap-3">
                  <CalloutMarker number={index + 1} />
                  <p className="text-body">{decision}</p>
                </li>
              ))}
            </ol>
          </div>
          <TextLink href="/work/clearpath" className="md:col-span-10">
            Read the case study
          </TextLink>
        </div>
      </Section>

      <Section number="04" label="Why" sheet="A-01 · 04/10" tone="ink">
        <div className="flex flex-col gap-3">
          <h2 className="text-heading">
            What stops studios <br className="max-md:hidden" />
            from getting inquiries
          </h2>
          <p className="text-caption font-mono uppercase text-ink-muted-dark">
            (From my review of eight architecture studio websites)
          </p>
        </div>
        <RowList items={problems} tone="ink" />
      </Section>

      <Section number="05" label="Work" sheet="A-01 · 05/10">
        <div className="grid items-center gap-8 md:grid-cols-10">
          <div className="flex flex-col gap-6 md:col-span-4">
            <p className="flex flex-wrap gap-3 text-caption font-mono uppercase">
              <span className="text-accent">(Concept project)</span>
              <span className="text-ink-muted">(Building materials supplier)</span>
            </p>
            <h2 className="text-heading">Core Logix</h2>
            <p className="text-body">
              A concept site for a construction and building materials supplier.
            </p>
            <p className="text-body">
              My goal was a site that is easy to use and also bold enough that a building materials
              supplier stands out and gets remembered.
            </p>
          </div>
          <div className="md:col-span-6">
            <ProjectShot
              image={corelogix}
              colour={corelogixColour}
              mobile={corelogixMobile}
              alt="First screen of the Core Logix concept website"
            />
          </div>
        </div>
      </Section>

      <Section number="06" label="Process" sheet="A-01 · 06/10">
        <h2 className="text-heading">How I work</h2>
        <ProcessSteps steps={processSteps} />
        <MorphCompare
          wireframeTop={wireNav}
          wireframeMain={wireMain}
          site={siteScreen}
          siteMobile={siteScreenMobile}
          alt="ClearPath Architecture concept: the first screen as a wireframe and as a finished design"
        />
      </Section>

      <Section number="07" label="Services" sheet="A-01 · 07/10">
        <h2 className="text-heading">What I offer</h2>
        <RowList
          aside="value"
          items={packages.map((item) => ({ title: item.name, text: item.price }))}
        />
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-body">
            Prices and timelines are starting points: landing pages from 3 weeks, multi-page
            websites from 5.
          </p>
          <TextLink href="/services">See services</TextLink>
        </div>
      </Section>

      <Section label="Field notes">
        <h2 className="text-heading">Buildings I stop for</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {fieldNotes.map((note) => (
            <li key={note.caption}>
              <Photo {...note} sizes="(width < 48rem) 100vw, 400px" />
            </li>
          ))}
        </ul>
      </Section>

      <Section number="08" label="About" sheet="A-01 · 08/10">
        <div className="grid gap-8 md:grid-cols-10">
          <Photo
            src={gallery}
            alt="Polina Semak in a New York gallery, between two abstract paintings"
            className="md:col-span-4"
          />
          <div className="flex flex-col gap-6 md:col-span-6">
            <h2 className="text-heading">A bit about me</h2>
            <p className="text-lead">{aboutText}</p>
            <p className="font-hand text-hand text-accent" data-draw="">
              Polina
            </p>
            <p className="border-t border-line pt-3 text-caption font-mono uppercase text-ink-muted">
              (I take projects under my own name and collaborate with Semak Agency)
            </p>
            <TextLink href="/about">More about me</TextLink>
          </div>
        </div>
      </Section>

      <Section number="09" label="Reviews" sheet="A-01 · 09/10">
        <h2 className="text-heading">What clients say</h2>
        <RowList items={testimonials} />
        <div>
          <Button href="/contact" arrow fullWidthOnMobile>
            Write to me
          </Button>
        </div>
      </Section>

      <RfiSection number="10" sheet="A-01 · 10/10" variant="home" />
    </>
  );
}
