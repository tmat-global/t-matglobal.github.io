import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { buildBreadcrumbSchema, buildContactPageSchema } from "@/lib/schema";

const TITLE =
  "Contact | Free Cloud Security Assessment";
const DESCRIPTION =
  "Contact T-Mat Global for a free DevOps and cloud security assessment or support with CI/CD, cloud and production operations for teams in the US, UAE and UK.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({ title: TITLE, description: DESCRIPTION, path: "/contact/" }),
};

export default function ContactPage() {
  const contactJsonLd = buildContactPageSchema({
    name: TITLE,
    description: DESCRIPTION,
    url: "/contact/",
    inLanguage: "en",
  });
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="CONTACT" restOfTitle="US" bgVariant="network" />

      <section className="bg-brand-grey py-20">
        <ScrollFadeIn className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-brand-black sm:text-4xl">
            Schedule <span className="text-brand-accent">A Demo</span>
          </h2>
          <p className="mt-4 font-body text-base text-brand-black/70">
            Pick a time that works for you and we&apos;ll walk you through
            how T-Mat Global secures your delivery pipeline.
          </p>
          <div className="mt-10 text-left">
            <CalendlyEmbed />
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-brand-black sm:text-4xl">
                Get In Touch <span className="text-brand-accent">With Us Now</span>
              </h2>

              <Image
                src="/illustrations/support.svg"
                alt="Illustration of a support engineer on a call"
                width={600}
                height={480}
                className="mt-8 h-auto w-full max-w-md"
              />

              <div className="mt-10">
                <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-brand-black/50">
                  Contact Information
                </h2>

                <div className="mt-4 space-y-4">
                  <a
                    href="mailto:info@t-matglobal.com"
                    className="flex items-center gap-3 font-body text-base text-brand-black/80 transition-colors hover:text-brand-accent"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-grey">
                      <Mail className="h-5 w-5 text-brand-accent" />
                    </span>
                    info@t-matglobal.com
                  </a>

                  <a
                    href="tel:+919356307015"
                    className="flex items-center gap-3 font-body text-base text-brand-black/80 transition-colors hover:text-brand-accent"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-grey">
                      <Phone className="h-5 w-5 text-brand-accent" />
                    </span>
                    +91 9356307015
                  </a>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </ScrollFadeIn>
      </section>
    </>
  );
}
