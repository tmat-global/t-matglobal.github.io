import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";
import { arabicServices } from "@/data/services.ar";
import { arabicIncluded } from "@/data/services-included.ar";
import { arabicServiceDetails } from "@/data/services-detail.ar";
import { seoMeta } from "@/lib/seo";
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
  const translation = arabicServices[params.slug];
  const detail = arabicServiceDetails[params.slug];

  if (!service || !translation || !detail) return {};

  const path = `/ar/services/${service.slug}/`;

  return {
    title: detail.seoTitle,
    description: translation.description,
    ...seoMeta({
      title: detail.seoTitle,
      description: translation.description,
      path,
      locale: "ar_AE",
    }),
    alternates: {
      canonical: `https://www.t-matglobal.com${path}`,
      languages: {
        en: `https://www.t-matglobal.com/services/${service.slug}/`,
        ar: `https://www.t-matglobal.com${path}`,
      },
    },
  };
}

export default function ArabicServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const service = services.find((item) => item.slug === params.slug);
  const translation = arabicServices[params.slug];
  const included = arabicIncluded[params.slug];
  const detail = arabicServiceDetails[params.slug];

  if (!service || !translation || !included || !detail) notFound();

  const serviceJsonLd = buildServiceSchema({
    name: translation.title,
    description: translation.description,
    url: `/ar/services/${service.slug}/`,
    inLanguage: "ar",
  });
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "الخدمات", url: "/ar/services/" },
    { name: translation.title, url: `/ar/services/${service.slug}/` },
  ]);
  const faqJsonLd = detail.faqs?.length ? buildFaqSchema(detail.faqs) : null;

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
        firstWord={translation.title}
        bgVariant="vault"
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
          <div>
            {detail.expandedDescription.map((paragraph, index) => (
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
              alt={translation.title}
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
              { text: "ما تشمله", color: "black" },
              { text: "الخدمة", color: "green" },
            ]}
          />
          <ul className="mt-8 space-y-4">
            {included.map((item, index) => (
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
              { text: "لمن صُممت", color: "black" },
              { text: "هذه الخدمة", color: "green" },
            ]}
          />
          <p className="mt-6 font-body text-lg leading-relaxed text-brand-black">
            {detail.whoThisIsFor}
          </p>
        </div>
      </section>

      {detail.faqs?.length ? (
        <section className="bg-brand-grey py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              segments={[
                { text: "الأسئلة", color: "black" },
                { text: "الشائعة", color: "green" },
              ]}
            />
            <div className="mt-8 space-y-6">
              {detail.faqs.map((faq) => (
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
            href="/ar/contact"
            className="block w-full rounded bg-brand-black px-10 py-5 font-heading text-lg font-bold uppercase tracking-wider text-white transition-colors hover:bg-black sm:inline-block sm:w-auto sm:text-xl"
          >
            احصل على تقييم DevSecOps مجاني
          </Link>
        </div>
      </section>
    </>
  );
}
