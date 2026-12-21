import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CalendlyEmbed from "@/components/CalendlyEmbed";

const TITLE = "احجز عرضاً توضيحياً";
const DESCRIPTION =
  "احجز اجتماعاً مع T-Mat Global لتتعرف على كيفية دمج الحماية الأمنية في خطوط أنابيب CI/CD وبيئات السحابة ومسار تسليم البرمجيات لديك.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/schedule-demo/",
    languages: {
      en: "https://www.t-matglobal.com/schedule-demo/",
      ar: "https://www.t-matglobal.com/ar/schedule-demo/",
      "x-default": "https://www.t-matglobal.com/schedule-demo/",
    },
  },
};

export default function ScheduleDemoPage() {
  return (
    <>
      <PageHero
        firstWord="احجز"
        restOfTitle="عرضاً توضيحياً"
        bgVariant="team"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <CalendlyEmbed height={800} locale="ar" />
        </div>
      </section>
    </>
  );
}
