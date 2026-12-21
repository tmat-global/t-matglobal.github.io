import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck, Clock, Globe } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { seoMeta } from "@/lib/seo";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/schema";

const TITLE = "خدمات DevOps وDevSecOps وأمان السحابة لشركات الخليج";
const DESCRIPTION =
  "شريك هندسي معترف به من DPIIT في الهند يقدم خدمات DevSecOps وأمان السحابة وتحصين Kubernetes وأتمتة الامتثال على مدار الساعة للمؤسسات في الإمارات والسعودية وقطر وعُمان والكويت والبحرين.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: "/ar/gcc/",
    locale: "ar_AE",
  }),
};

const GCC_FRAMEWORKS = [
  "المملكة العربية السعودية: الجاهزية التقنية لضوابط الهيئة الوطنية للأمن السيبراني (NCA ECC) وإطار الأمن السيبراني للبنك المركزي السعودي (SAMA)",
  "الإمارات العربية المتحدة: ضوابط أمان السحابة وخطوط التسليم المتوافقة مع قانون حماية البيانات الشخصية (PDPL) ومعايير NESA وADHICS",
  "قطر والبحرين وعُمان والكويت: أتمتة جمع أدلة الامتثال لمعايير ISO 27001 وSOC 2 وPCI DSS",
  "إدارة الوضع الأمني السحابي (CSPM) عبر مناطق AWS الشرق الأوسط (الإمارات والبحرين) ومناطق Azure",
];

const DELIVERY_ADVANTAGES = [
  {
    Icon: Clock,
    title: "توافق زمني بفارق ساعة ونصف فقط",
    description:
      "انطلاقاً من مقرنا الهندسي في بونه بالهند (IST)، نتمتع بتداخل شبه كامل مع توقيت الخليج (الإمارات وعُمان) والتوقيت العربي القياسي (السعودية وقطر والكويت والبحرين)، مع تغطية مُدارة على مدار الساعة.",
  },
  {
    Icon: ShieldCheck,
    title: "خبرة مؤسسية بمستوى Fortune 100",
    description:
      "تأسست الشركة على يد مهندس معتمد بشهادة AWS DevOps Engineer Professional بخبرة تسليم مؤسسية في T-Mobile USA، لننقل انضباط الحوكمة وموثوقية الإنتاج إلى مؤسسات الخليج.",
  },
  {
    Icon: Globe,
    title: "تخصص خالص في DevSecOps وتطوير البرمجيات",
    description:
      "سواء عبر تحصين عناقيد Kubernetes وخطوط GitHub/GitLab القائمة أو بناء منصات سحابية آمنة من الصفر، يقود كل مشروع مهندسون متخصصون في الأمان أولاً.",
  },
];

export default function ArabicGccPage() {
  const serviceJsonLd = buildServiceSchema({
    name: TITLE,
    description: DESCRIPTION,
    url: "/ar/gcc/",
    inLanguage: "ar",
  });
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "حلول دول الخليج", url: "/ar/gcc/" },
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
        firstWord="دول الخليج"
        restOfTitle="DEVSECOPS وأمان السحابة"
        subheadline="خدمات DevOps المؤسسية، وتأمين خطوط أنابيب CI/CD، وتحصين السحابة، والعمليات المُدارة على مدار الساعة من الهند لخدمة الشركات في الإمارات والسعودية وقطر وعُمان والكويت والبحرين."
        ctaLabel="احجز استشارة لمنطقتك"
        ctaHref="/ar/contact/"
        bgVariant="network"
      />

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            className="mb-14"
            segments={[
              { text: "مصممة لمؤسسات", color: "black" },
              { text: "دول الخليج العربي", color: "green" },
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
              { text: "الامتثال", color: "black" },
              { text: "وحوكمة السحابة", color: "green" },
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
              href="/ar/services/cloud-security/"
              className="rounded bg-brand-black px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-black/80"
            >
              خدمات أمان السحابة
            </Link>
            <Link
              href="/ar/services/managed-devsecops/"
              className="rounded bg-brand-green px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-green-dark"
            >
              خدمات DevSecOps المُدارة
            </Link>
            <Link
              href="/ar/vaultrak/"
              className="rounded border-2 border-brand-black px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-black hover:text-white"
            >
              استكشف VaultRak
            </Link>
          </div>
        </ScrollFadeIn>
      </section>
    </>
  );
}
