import type { Metadata } from "next";
import Link from "next/link";
import { seoMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import DeviceMockupCarousel from "@/components/DeviceMockupCarousel";
import DashboardGallery from "@/components/DashboardGallery";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { buildBreadcrumbSchema } from "@/lib/schema";

const TITLE =
  "Our Work | DevOps and Security Case Studies";
const DESCRIPTION =
  "Projects T-Mat Global has built, secured and operated, from hotel operations software to healthcare systems, ERPs and laboratory information systems.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({ title: TITLE, description: DESCRIPTION, path: "/our-work/" }),
};

export default function OurWorkPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Our Work", url: "/our-work/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="OUR" restOfTitle="WORK" bgVariant="chart" />
      <DeviceMockupCarousel />
      <DashboardGallery />

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            className="mb-12"
            segments={[
              { text: "ENTERPRISE", color: "black" },
              { text: "DELIVERY SCOPE", color: "green" },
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
                    {project.sector}
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-bold uppercase tracking-tight text-brand-black">
                    {project.name}
                  </h2>
                  <p className="mt-3 font-body text-base leading-relaxed text-brand-black/80">
                    {project.caption}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-black/10 pt-5">
                  {project.serviceSlugs.map((slug) => {
                    const svc = services.find((item) => item.slug === slug);
                    if (!svc) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/services/${slug}/`}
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
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-brand-black sm:text-3xl">
            Discuss Your Next Engineering or DevSecOps Project
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact/"
              className="block w-full rounded bg-brand-black px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-black/85 sm:inline-block sm:w-auto"
            >
              Contact Us
            </Link>
            <Link
              href="/schedule-demo/"
              className="block w-full rounded border-2 border-brand-black px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-black hover:text-white sm:inline-block sm:w-auto"
            >
              Schedule a Demo
            </Link>
          </div>
        </ScrollFadeIn>
      </section>
    </>
  );
}
