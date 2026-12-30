import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import DeviceMockupCarousel from "@/components/DeviceMockupCarousel";
import DashboardGallery from "@/components/DashboardGallery";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { projects } from "@/data/projects";
import { arabicServices } from "@/data/services.ar";
import { buildBreadcrumbSchema } from "@/lib/schema";

const TITLE = "أعمالنا | نماذج مشاريع DevOps والأمان";
const DESCRIPTION =
  "تعرّف على مشاريع T-Mat Global في أنظمة إدارة العمليات الفندقية، والأنظمة الصحية، وأنظمة ERP، وأنظمة إدارة معلومات المختبرات.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/our-work/",
    languages: {
      en: "https://www.t-matglobal.com/our-work/",
      ar: "https://www.t-matglobal.com/ar/our-work/",
      "x-default": "https://www.t-matglobal.com/our-work/",
    },
  },
};

export default function OurWorkPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "أعمالنا", url: "/ar/our-work/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="نماذج" restOfTitle="أعمالنا" bgVariant="chart" />
      <DeviceMockupCarousel locale="ar" />
      <DashboardGallery locale="ar" />

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            className="mb-12"
            segments={[
              { text: "نطاق التسليم", color: "black" },
              { text: "المؤسسي", color: "green" },
            ]}
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="flex flex-col justify-between rounded-lg border border-black/5 bg-brand-grey p-8 shadow-sm"
              >
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-widest text-brand-accent">
                    {project.arabicSector}
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-bold tracking-tight text-brand-black">
                    {project.arabicName}
                  </h2>
                  <p className="mt-3 font-body text-base leading-relaxed text-brand-black/80">
                    {project.arabicCaption}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-black/10 pt-5">
                  {project.serviceSlugs.map((slug) => {
                    const svc = arabicServices[slug];
                    if (!svc) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/ar/services/${slug}/`}
                        className="rounded-full border border-brand-black/15 bg-white px-3 py-1.5 font-body text-xs font-semibold text-brand-black transition-colors hover:border-brand-accent hover:text-brand-accent"
                      >
                        {svc.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-brand-green py-16">
        <ScrollFadeIn className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-black sm:text-3xl">
            ناقش مشروعك القادم في الهندسة السحابية أو DevSecOps
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/ar/contact/"
              className="block w-full rounded bg-brand-black px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-black/85 sm:inline-block sm:w-auto"
            >
              تواصل معنا
            </Link>
            <Link
              href="/ar/schedule-demo/"
              className="block w-full rounded border-2 border-brand-black px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-black hover:text-white sm:inline-block sm:w-auto"
            >
              احجز عرضاً توضيحياً
            </Link>
          </div>
        </ScrollFadeIn>
      </section>
    </>
  );
}
