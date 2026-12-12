import { Button } from "@/components/Button/Button";
import { ContactForm } from "@/components/ContactForm/ContactForm";
import { Section } from "@/components/Section/Section";
import { site } from "@/lib/site";

/** Синя секція із заявкою: спільна для Home (коротка) і Contact (з полем сайту, email і записом на дзвінок). */
export function RfiSection({
  number,
  sheet,
  variant,
  sent = false,
}: {
  number: string;
  sheet: string;
  variant: "home" | "contact";
  sent?: boolean;
}) {
  const bookingHref =
    site.bookingUrl || `mailto:${site.email}?subject=${encodeURIComponent("Book a call")}`;
  return (
    <Section id="rfi" number={number} label="Contact" sheet={sheet} tone="accent">
      <div className="grid gap-8 md:grid-cols-10">
        <div className="flex flex-col gap-6 md:col-span-5">
          <h2 className="text-heading">
            Request for <br className="max-md:hidden" />
            information
          </h2>
          <p className="text-lead">
            Send a short RFI about your website. <br className="max-md:hidden" />I reply within{" "}
            {site.replyTime}.
          </p>
          <div className="flex flex-col gap-3 border-t border-surface pt-3">
            <p className="text-caption font-mono uppercase">(Or email)</p>
            <a
              href={`mailto:${site.email}`}
              className="self-start text-lead underline underline-offset-4 outline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-surface"
            >
              {site.email}
            </a>
            {variant === "contact" && (
              <Button href={bookingHref} variant="inverse-outline" arrow fullWidthOnMobile>
                Book a call
              </Button>
            )}
          </div>
        </div>
        <div className="md:col-span-5">
          <ContactForm
            email={site.email}
            replyTime={site.replyTime}
            nextOpening={site.nextOpening}
            withWebsite={variant === "contact"}
            sent={sent}
          />
        </div>
      </div>
    </Section>
  );
}
