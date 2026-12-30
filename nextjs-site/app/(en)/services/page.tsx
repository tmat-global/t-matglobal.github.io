import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ServicesFullList from "@/components/ServicesFullList";
import { buildBreadcrumbSchema } from "@/lib/schema";

const TITLE =
  "DevOps, Cloud Security & DevSecOps Services";
const DESCRIPTION =
  "Explore T-Mat Global's DevOps, cloud security, CI/CD security, Kubernetes security and managed operations services for teams in the US, UAE and UK.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({ title: TITLE, description: DESCRIPTION, path: "/services/" }),
};

export default function ServicesPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="SERVICES" bgVariant="dashboard" />
      <ServicesFullList />
    </>
  );
}
