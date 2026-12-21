import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ServicesFullList from "@/components/ServicesFullList";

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
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/services/",
    languages: {
      en: "https://www.t-matglobal.com/services/",
      ar: "https://www.t-matglobal.com/ar/services/",
    },
  },
};

export default function ArabicServicesPage() {
  return (
    <>
      <PageHero firstWord="خدماتنا" restOfTitle="المتخصصة" bgVariant="dashboard" />
      <ServicesFullList locale="ar" />
    </>
  );
}
