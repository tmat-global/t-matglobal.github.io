import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck, Clock, Globe } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { seoMeta } from "@/lib/seo";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/schema";

const TITLE = "DevOps, DevSecOps & Cloud Security for GCC Enterprises";
const DESCRIPTION =
  "DPIIT-recognized engineering partner in India delivering 24/7 DevSecOps, cloud security, Kubernetes hardening, and compliance automation for enterprises in the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({ title: TITLE, description: DESCRIPTION, path: "/gcc/" }),
};

const GCC_FRAMEWORKS = [
  "Saudi Arabia: NCA Essential Cybersecurity Controls (ECC) & SAMA Cybersecurity Framework technical readiness",
  "UAE: UAE PDPL, NESA / IAS, and ADHICS cloud & pipeline security controls",
  "Qatar, Bahrain, Oman & Kuwait: ISO 27001, SOC 2, and PCI DSS automated compliance evidence",
  "Cloud Security Posture Management (CSPM) across AWS Middle East (UAE & Bahrain) and Azure regions",
];

const DELIVERY_ADVANTAGES = [
  {
    Icon: Clock,
    title: "1.5-Hour Time Zone Alignment",
    description:
      "Operating from Pune, India (IST) gives our engineering teams near-complete overlap with Gulf Standard Time (UAE, Oman) and Arabia Standard Time (Saudi Arabia, Qatar, Kuwait, Bahrain), plus 24/7 managed coverage.",
  },
  {
    Icon: ShieldCheck,
    title: "Fortune 100 Ecosystem Pedigree",
    description:
      "Founded by an AWS Certified DevOps Engineer Professional with enterprise delivery experience at T-Mobile USA, bringing strict CI/CD governance and production reliability to GCC organizations.",
  },
  {
    Icon: Globe,
    title: "Pure-Play DevSecOps & Custom Engineering",
    description:
      "From hardening existing Kubernetes clusters and GitHub/GitLab pipelines to building secure cloud-native platforms end to end, every engagement is led by dedicated security-first engineers.",
  },
];

export default function GccPage() {
  const serviceJsonLd = buildServiceSchema({
    name: TITLE,
    description: DESCRIPTION,
    url: "/gcc/",
    inLanguage: "en",
  });
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "GCC Enterprise Solutions", url: "/gcc/" },
  ]);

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

      <PageHero
        firstWord="GCC"
        restOfTitle="DEVSECOPS & CLOUD SECURITY"
        subheadline="Enterprise DevOps, CI/CD pipeline security, cloud hardening, and 24/7 managed operations delivered from India for organizations across the UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain."
        ctaLabel="Schedule a GCC Consultation"
        ctaHref="/contact/"
        bgVariant="network"
      />

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            className="mb-14"
            segments={[
              { text: "BUILT FOR", color: "black" },
              { text: "GCC ENTERPRISES", color: "green" },
            ]}
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {DELIVERY_ADVANTAGES.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="rounded-lg border border-black/5 bg-brand-grey p-8 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green">
                  <Icon className="h-6 w-6 text-brand-black" />
                </div>
                <h2 className="mt-5 font-heading text-lg font-bold uppercase tracking-tight text-brand-black">
                  {title}
                </h2>
                <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/75">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-brand-grey py-20">
        <ScrollFadeIn className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            className="mb-10"
            segments={[
              { text: "COMPLIANCE &", color: "black" },
              { text: "CLOUD GOVERNANCE", color: "green" },
            ]}
          />
          <ul className="space-y-4">
            {GCC_FRAMEWORKS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-green">
                  <Check className="h-3.5 w-3.5 text-brand-black" strokeWidth={3} />
                </span>
                <span className="font-body text-base text-brand-black/80">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href="/services/cloud-security/"
              className="rounded bg-brand-black px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-black/80"
            >
              Cloud Security Services
            </Link>
            <Link
              href="/services/managed-devsecops/"
              className="rounded bg-brand-green px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-green-dark"
            >
              24/7 Managed DevSecOps
            </Link>
            <Link
              href="/vaultrak/"
              className="rounded border-2 border-brand-black px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-black hover:text-white"
            >
              Explore VaultRak
            </Link>
          </div>
        </ScrollFadeIn>
      </section>
    </>
  );
}
