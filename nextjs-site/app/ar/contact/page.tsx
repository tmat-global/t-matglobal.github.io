import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { buildBreadcrumbSchema, buildContactPageSchema } from "@/lib/schema";

const TITLE = "تواصل معنا | تقييم مجاني لأمان السحابة";
const DESCRIPTION =
  "تواصل مع T-Mat Global للحصول على تقييم مجاني لـ DevOps وأمان السحابة، أو لمناقشة دعم CI/CD والمنصات السحابية وبيئات الإنتاج.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/contact/",
    languages: {
      en: "https://www.t-matglobal.com/contact/",
      ar: "https://www.t-matglobal.com/ar/contact/",
      "x-default": "https://www.t-matglobal.com/contact/",
    },
  },
};

export default function ContactPage() {
  const contactJsonLd = buildContactPageSchema({
    name: TITLE,
    description: DESCRIPTION,
    url: "/ar/contact/",
    inLanguage: "ar",
  });
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "تواصل معنا", url: "/ar/contact/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="تواصل" restOfTitle="معنا" bgVariant="network" />

      <section className="bg-brand-grey py-20">
        <ScrollFadeIn className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-brand-black sm:text-4xl">
            احجز <span className="text-brand-accent">عرضاً توضيحياً</span>
          </h2>
          <p className="mt-4 font-body text-base text-brand-black/70">
            اختر الموعد المناسب لك وسنستعرض معك كيف تحمي T-Mat Global خطوط تسليم البرمجيات لديك.
          </p>
          <div className="mt-10 text-start">
            <CalendlyEmbed locale="ar" />
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-brand-black sm:text-4xl">
                تواصل <span className="text-brand-accent">مباشرة</span>
              </h2>

              <Image
                src="/illustrations/support.svg"
                alt="رسم توضيحي لمهندس دعم فني"
                width={600}
                height={480}
                className="mt-8 h-auto w-full max-w-md"
              />

              <div className="mt-10">
                <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-brand-black/50">
                  قنوات التواصل
                </h2>

                <div className="mt-4 space-y-4">
                  <a
                    href="mailto:info@t-matglobal.com"
                    className="flex items-center gap-3 font-body text-base text-brand-black/80 transition-colors hover:text-brand-accent"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-grey">
                      <Mail className="h-5 w-5 text-brand-accent" />
                    </span>
                    info@t-matglobal.com
                  </a>

                  <a
                    href="tel:+919356307015"
                    className="flex items-center gap-3 font-body text-base text-brand-black/80 transition-colors hover:text-brand-accent"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-grey">
                      <Phone className="h-5 w-5 text-brand-accent" />
                    </span>
                    <span dir="ltr">+91 9356307015</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <ContactForm locale="ar" />
            </div>
          </div>
        </ScrollFadeIn>
      </section>
    </>
  );
}
