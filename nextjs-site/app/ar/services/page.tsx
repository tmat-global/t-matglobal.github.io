import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ServicesFullList from "@/components/ServicesFullList";
import { buildBreadcrumbSchema } from "@/lib/schema";

const TITLE = "خدمات DevOps وأمان السحابة وDevSecOps";
const DESCRIPTION =
  "استكشف خدمات T-Mat Global في تطوير البرمجيات، واستشارات DevSecOps، وأمان خطوط أنابيب CI/CD، وأمان السحابة، وأمان Kubernetes، وأتمتة الامتثال، وإدارة الثغرات، والعمليات المُدارة على مدار الساعة.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: "/ar/services/",
    locale: "ar_AE",
  }),
};

export default function ArabicServicesPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "الخدمات", url: "/ar/services/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="خدماتنا" restOfTitle="المتخصصة" bgVariant="dashboard" />
      <ServicesFullList locale="ar" />
    </>
  );
}
