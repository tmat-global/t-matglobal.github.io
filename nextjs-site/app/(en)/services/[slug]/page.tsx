import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";
import Image from "next/image";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from "@/lib/schema";

interface ServiceDetailPageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: ServiceDetailPageProps): Metadata {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.description,
    ...seoMeta({
      title: service.seoTitle,
      description: service.description,
      path: `/services/${service.slug}/`,
    }),
  };
}

export default function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) notFound();

  const [firstWord, ...restWords] = service.title.split(" ");
  const restOfTitle = restWords.join(" ");

  const serviceJsonLd = buildServiceSchema({
    name: service.title,
    description: service.description,
    url: `/services/${service.slug}/`,
    inLanguage: "en",
  });
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services/" },
    { name: service.title, url: `/services/${service.slug}/` },
  ]);
  const faqJsonLd = service.faqs?.length ? buildFaqSchema(service.faqs) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      <PageHero
        firstWord={firstWord}
        restOfTitle={restOfTitle || undefined}
        bgVariant="vault"
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
          <div>
            {service.expandedDescription.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 font-body text-lg leading-relaxed text-brand-black first:mt-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mx-auto w-full overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={service.image ?? `/services/${service.slug}.jpg`}
              alt={service.title}
              width={800}
              height={533}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            segments={[
              { text: "WHAT'S", color: "black" },
              { text: "INCLUDED", color: "green" },
            ]}
          />
          <ul className="mt-8 space-y-4">
            {service.whatsIncluded.map((item, index) => (
              <li
                key={index}
                className="flex gap-3 font-body text-lg text-brand-black"
              >
                <span className="mt-1 text-brand-accent">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            segments={[
              { text: "WHO THIS", color: "black" },
              { text: "IS FOR", color: "green" },
            ]}
          />
          <p className="mt-6 font-body text-lg leading-relaxed text-brand-black">
            {service.whoThisIsFor}
          </p>
        </div>
      </section>

      {service.faqs?.length ? (
        <section className="bg-brand-grey py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              segments={[
                { text: "FREQUENTLY ASKED", color: "black" },
                { text: "QUESTIONS", color: "green" },
              ]}
            />
            <div className="mt-8 space-y-6">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-lg border border-black/5 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-heading text-lg font-bold tracking-tight text-brand-black">
                    {faq.question}
                  </h3>
                  <p className="mt-3 font-body text-base leading-relaxed text-brand-black/80">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-brand-green py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Link
            href="/contact"
            className="block w-full rounded bg-brand-black px-10 py-5 font-heading text-lg font-bold uppercase tracking-wider text-white transition-colors hover:bg-black sm:inline-block sm:w-auto sm:text-xl"
          >
            Get a Free DevSecOps Assessment
          </Link>
        </div>
      </section>
    </>
  );
}
