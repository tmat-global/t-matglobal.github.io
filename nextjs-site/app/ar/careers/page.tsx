import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";

const TITLE = "انضم إلينا | وظائف T-Mat Global";
const DESCRIPTION =
  "تواصل T-Mat Global Technologies نموها. نرحب بتواصل المتخصصين في DevOps وDevSecOps وأمان السحابة وهندسة المنصات.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/careers/",
    languages: {
      en: "https://www.t-matglobal.com/careers/",
      ar: "https://www.t-matglobal.com/ar/careers/",
      "x-default": "https://www.t-matglobal.com/careers/",
    },
  },
};

export default function CareersPage() {
  return (
    <>
      <PageHero firstWord="انضم" restOfTitle="إلينا" bgVariant="team" />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 w-full max-w-xs">
            <Image
              src="/legal/careers.svg"
              alt=""
              width={400}
              height={400}
              className="mx-auto h-auto w-full max-w-sm"
            />
          </div>

          <p className="font-body text-lg leading-relaxed text-brand-black/80">
            تواصل T-Mat Global Technologies توسعها المستمر. وبصفتنا شركة
            معترفاً بها من DPIIT ومتخصصة بالكامل في DevSecOps وتخدم عملاء في
            الولايات المتحدة والإمارات والمملكة المتحدة، نرحب دائماً بالمهندسين
            الشغوفين بالأمان والأتمتة والتسليم الموثوق.
          </p>

          <p className="mt-6 font-body text-lg leading-relaxed text-brand-black/80">
            لا تتوفر شواغر محددة منشورة هنا في الوقت الحالي. إذا كنت ترغب في
            أن تكون ضمن قاعدة مرشحينا للفرص المستقبلية في هندسة DevSecOps أو
            أمان السحابة أو هندسة المنصات، يسعدنا استلام سيرتك الذاتية مع نبذة
            مختصرة عبر البريد الإلكتروني أدناه.
          </p>

          <a
            href="mailto:info@t-matglobal.com?subject=Career%20Inquiry"
            className="mt-10 block w-full rounded bg-brand-green px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-green-dark sm:inline-block sm:w-auto"
          >
            info@t-matglobal.com
          </a>
        </div>
      </section>
    </>
  );
}
