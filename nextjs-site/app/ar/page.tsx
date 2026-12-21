import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesGrid from "@/components/ServicesGrid";
import WorkflowSteps from "@/components/WorkflowSteps";
import TechStackCarousel from "@/components/TechStackCarousel";
import AboutCompany from "@/components/AboutCompany";
import OurVision from "@/components/OurVision";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import OurProjects from "@/components/OurProjects";
import VaultRakSection from "@/components/VaultRakSection";
import BusinessVideo from "@/components/BusinessVideo";

export const metadata: Metadata = {
  title: "خدمات DevOps وأمان السحابة وDevSecOps",
  description:
    "T-Mat Global شركة تقنية متخصصة ومعترف بها من DPIIT في الهند، تقدم خدمات DevOps وDevSecOps وأمان البنية السحابية والأمن السيبراني والعمليات المُدارة للشركات في الخليج والعالم.",
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/",
    languages: {
      en: "https://www.t-matglobal.com/",
      ar: "https://www.t-matglobal.com/ar/",
      "x-default": "https://www.t-matglobal.com/",
    },
  },
};

export default function ArabicHomePage() {
  return (
    <>
      <PageHero
        firstWord="أمان"
        restOfTitle="DEVOPS. بتسليم موثوق."
        subheadline="شركة هندية متخصصة بالكامل في DevSecOps. أمان خطوط أنابيب CI/CD على مستوى المؤسسات، وأمان السحابة، وخدمات DevSecOps مُدارة على مدار الساعة للشركات في الولايات المتحدة والإمارات ودول الخليج والمملكة المتحدة."
        ctaLabel="احصل على تقييم DevSecOps مجاني"
        ctaHref="/ar/contact"
        bgVariant="pipeline"
      />
      <ServicesGrid limit={6} locale="ar" />
      <WorkflowSteps locale="ar" />
      <TechStackCarousel locale="ar" />
      <AboutCompany locale="ar" />
      <OurVision locale="ar" />
      <TestimonialCarousel locale="ar" />
      <OurProjects locale="ar" />
      <VaultRakSection locale="ar" />
      <BusinessVideo locale="ar" />
    </>
  );
}
