import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import TechBackground from "@/components/hero-bg/TechBackground";
import { buildBreadcrumbSchema } from "@/lib/schema";
import {
  Workflow,
  ShieldAlert,
  Gauge,
  Activity,
  ListChecks,
  Clock,
  Plug,
  Radar,
  ClipboardList,
} from "lucide-react";

const TITLE = "VaultRak | منصة DevSecOps المُدارة";
const DESCRIPTION =
  "تمنحك منصة VaultRak رؤية مستمرة لأمان خطوط أنابيب CI/CD، وإدارة الثغرات حسب الخطورة، وتتبع مؤشرات الامتثال، بدعم من فريق T-Mat Global المُدار.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/vaultrak/",
    languages: {
      en: "https://www.t-matglobal.com/vaultrak/",
      ar: "https://www.t-matglobal.com/ar/vaultrak/",
      "x-default": "https://www.t-matglobal.com/vaultrak/",
    },
  },
};

const FEATURES = [
  {
    Icon: Workflow,
    title: "رؤية شاملة لأمان خطوط الأنابيب",
    description:
      "اعرض كل مرحلة من مراحل خط أنابيب CI/CD، بدءاً من الشيفرة المصدرية والبناء والاختبار وحتى الفحص والنشر، مع إظهار الحالة الأمنية لكل خطوة بوضوح بدلاً من إخفائها داخل سجلات البناء.",
  },
  {
    Icon: ShieldAlert,
    title: "إدارة الثغرات حسب مستوى الخطورة",
    description:
      "تصنيف النتائج وفق القابلية الفعلية للاستغلال والأثر على الأعمال، مما يساعد الفرق على معالجة المخاطر الجوهرية أولاً بدلاً من ملاحقة التنبيهات منخفضة الأهمية.",
  },
  {
    Icon: Gauge,
    title: "تتبع مؤشرات الامتثال",
    description:
      "مؤشرات امتثال فورية متوافقة مع أطر مثل SOC 2 وISO 27001، مدعومة بأدلة تجمعها منصة VaultRak تلقائياً من أدواتكم القائمة.",
  },
  {
    Icon: Activity,
    title: "مراقبة فورية مستمرة",
    description:
      "مراقبة متواصلة لخطوط الأنابيب والبنية التحتية والوضع الأمني، مع تحديثات فورية عند تغير البيئة بدلاً من الاعتماد على فحص أسبوعي متأخر.",
  },
  {
    Icon: ListChecks,
    title: "تتبع المشكلات ومسار المعالجة",
    description:
      "متابعة كل مشكلة من لحظة اكتشافها حتى حلها مع تحديد واضح للمسؤول والحالة وسجل تدقيق متكامل جاهز للمراجعة.",
  },
  {
    Icon: Clock,
    title: "دعم عمليات مُدار على مدار الساعة",
    description:
      "ليست VaultRak مجرد برنامج فحسب، بل يدعمها فريق DevSecOps المُدار في T-Mat Global الذي يراقب بيئتكم على مدار الساعة طوال أيام الأسبوع.",
  },
];

const STEPS = [
  {
    number: 1,
    Icon: Plug,
    title: "اربط خطوط الأنابيب لديك",
    description:
      "اربط أدوات CI/CD والحسابات السحابية ومستودعات الكود خلال دقائق بصلاحيات قراءة فقط ومبدأ أقل امتياز.",
  },
  {
    number: 2,
    Icon: Radar,
    title: "مراقبة مستمرة عبر VaultRak",
    description:
      "تعمل عمليات الفحص المؤتمت وتتبع الوضع الأمني وجمع أدلة الامتثال على مدار الساعة دون تدخل يدوي.",
  },
  {
    number: 3,
    Icon: ClipboardList,
    title: "احصل على مهام معالجة مرتبة الأولوية",
    description:
      "يتم تقييم كل نتيجة وتتبعها وإسنادها إلى المسؤول المختص مع إرشادات معالجة واضحة وحالة متابعة محدثة.",
  },
];

export default function VaultRakPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "VaultRak", url: "/ar/vaultrak/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-brand-black">
        <TechBackground variant="vault" />

        <ScrollFadeIn className="relative z-10 mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-green-light">
            منصة DevSecOps المُدارة
          </p>

          <h1 className="mt-4 font-heading text-5xl font-bold uppercase leading-none tracking-tight text-white sm:text-6xl md:text-7xl">
            Vault<span className="text-brand-green-light">Rak</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-white/80">
            رؤية مستمرة لأمان خطوط الأنابيب، وإدارة الثغرات، ومؤشرات
            الامتثال، مدعومة بفريق DevSecOps المُدار من T-Mat Global على مدار
            الساعة.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://vaultrak.t-matglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded bg-brand-green px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-green-dark sm:inline-block"
            >
              تشغيل VaultRak
            </a>

            <Link
              href="/ar/schedule-demo/"
              className="block rounded border-2 border-white px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-brand-black sm:inline-block"
            >
              احجز عرضاً توضيحياً
            </Link>
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <h2 className="text-center font-heading text-3xl font-bold uppercase tracking-tight text-brand-black sm:text-4xl">
              كل ما يحتاجه فريقك في
              <span className="text-brand-accent"> منصة واحدة</span>
            </h2>
          </ScrollFadeIn>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ Icon, title, description }, i) => (
              <ScrollFadeIn
                key={title}
                delayMs={(i % 3) * 100}
                className="rounded-lg border border-black/5 bg-brand-grey p-8 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green">
                  <Icon className="h-6 w-6 text-brand-black" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold uppercase tracking-tight text-brand-black">
                  {title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/70">
                  {description}
                </p>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <h2 className="text-center font-heading text-3xl font-bold uppercase tracking-tight text-brand-black sm:text-4xl">
              كيف <span className="text-brand-accent">تعمل المنصة</span>
            </h2>
          </ScrollFadeIn>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {STEPS.map(({ number, Icon, title, description }, i) => (
              <ScrollFadeIn
                key={number}
                delayMs={i * 100}
                className="text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-green">
                  <Icon className="h-7 w-7 text-brand-black" />
                </div>
                <p className="mt-4 font-heading text-sm font-bold uppercase tracking-widest text-brand-accent">
                  الخطوة {number}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold uppercase tracking-tight text-brand-black">
                  {title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/70">
                  {description}
                </p>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            شاهد <span className="text-brand-green-light">VaultRak</span>
            أثناء العمل
          </h2>

          <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-lg shadow-2xl ring-1 ring-white/10">
            <div className="flex items-center gap-2 bg-[#0B0D10] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
              <div className="ms-3 h-5 flex-1 rounded bg-white/10" />
            </div>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/vaultrak.png"
                alt="لوحة تحكم VaultRak التي تعرض عدد الثغرات وحالة أمان خطوط الأنابيب ومؤشر الامتثال وأحدث النتائج"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-brand-green py-16">
        <ScrollFadeIn className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-brand-black sm:text-3xl">
            شاهد VaultRak يعمل على خطوط الأنابيب لديك
          </h2>
          <Link
            href="/ar/schedule-demo/"
            className="mt-8 block w-full rounded bg-brand-black px-10 py-5 text-center font-heading text-lg font-bold uppercase tracking-wider text-white transition-colors hover:bg-black sm:inline-block sm:w-auto sm:text-xl"
          >
            احجز عرضاً توضيحياً
          </Link>
        </ScrollFadeIn>
      </section>
    </>
  );
}
