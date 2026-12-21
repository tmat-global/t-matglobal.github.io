import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import DeviceMockupCarousel from "@/components/DeviceMockupCarousel";
import DashboardGallery from "@/components/DashboardGallery";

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
  return (
    <>
      <PageHero firstWord="نماذج" restOfTitle="أعمالنا" bgVariant="chart" />
      <DeviceMockupCarousel locale="ar" />
      <DashboardGallery locale="ar" />
    </>
  );
}
