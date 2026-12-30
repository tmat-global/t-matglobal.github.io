import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import Image from "next/image";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import AboutTaglineBand from "@/components/AboutTaglineBand";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { buildBreadcrumbSchema } from "@/lib/schema";

const TITLE = "من نحن | شريك DevOps وDevSecOps بقيادة مؤسسين من الهند";
const DESCRIPTION =
  "شركة هندية معترف بها من DPIIT Startup India بقيادة مؤسس حاصل على شهادة AWS DevOps Engineer Professional وخبرة إنتاجية من منظومة شركات Fortune 100.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: "/ar/about/",
    locale: "ar_AE",
  }),
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/about/",
    languages: {
      en: "https://www.t-matglobal.com/about/",
      ar: "https://www.t-matglobal.com/ar/about/",
    },
  },
};

const ACCOMPLISHMENTS = [
  "بناء ممارسة DevSecOps متكاملة تشمل أمان CI/CD، وأمان السحابة، وأمان الحاويات، وأتمتة الامتثال، وإدارة الثغرات، والبنية التحتية كبرمجية",
  "الحصول على اعتماد DPIIT Startup India في الهند",
  "تأسيس قدرات عمليات مُدارة على مدار الساعة متوافقة مع ساعات العمل في الولايات المتحدة والإمارات ودول الخليج والمملكة المتحدة",
  "نقل انضباط التسليم المؤسسي المكتسب داخل بيئات شركات Fortune 100 مثل T-Mobile USA إلى الشركات النامية التي لم يكن بمقدورها الوصول إليه سابقاً",
];

const DIFFERENTIATORS = [
  "تركيز متخصص بالكامل: الأمان وخطوط تسليم البرمجيات هما مجال عملنا الوحيد وليس خدمة جانبية",
  "خبرة مؤسسية راسخة: عمل فريقنا داخل بيئات تسليم منظومة شركات Fortune 100 وليس مجرد التعامل معها عن بُعد",
  "مرونة الشركات الناشئة: شركة معترف بها من DPIIT، رشيقة وقادرة على التحرك بالسرعة التي تحتاجها الشركات النامية",
  "تغطية حقيقية على مدار الساعة: نموذج تسليم مصمم فعلياً حول المناطق الزمنية للولايات المتحدة والإمارات والمملكة المتحدة لضمان استمرارية السياق",
];

export default function ArabicAboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "من نحن", url: "/ar/about/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="من" restOfTitle="نحن" bgVariant="team" />
      <AboutTaglineBand locale="ar" />

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 font-body text-base leading-relaxed text-brand-black/80">
            <p>
              تأسست شركة T-Mat Global Technologies انطلاقاً من ملاحظة واضحة:
              تتعامل معظم المؤسسات مع الأمان كنقطة فحص أخيرة تُضاف في نهاية
              تسليم البرمجيات، بدلاً من كونه خاصية مبنية داخل خط التسليم نفسه.
              هذه الفجوة بين سرعة الإطلاق التي تسعى إليها الفرق الحديثة وقدرة
              فرق الأمان على مواكبتها هي المساحة التي يعمل فيها{" "}
              <strong className="font-semibold text-brand-black">
                التخصص الخالص في DevSecOps
              </strong>
              ، وهي الفجوة التي أسسنا T-Mat Global لسدها.
            </p>

            <p>
              أمضى مؤسس الشركة سنوات كـ{" "}
              <strong className="font-semibold text-brand-black">
                مهندس DevOps مؤسسي في شركة T-Mobile USA
              </strong>
              ، حيث عمل داخل منظومة تسليم تابعة لشركات Fortune 100 حيث كان لا بد
              من تعايش سرعة الإصدار والامتثال الأمني على نطاق واسع. وقد رسّخت
              تلك التجربة قناعة انتقلت مباشرة إلى T-Mat Global:{" "}
              <strong className="font-semibold text-brand-black">
                معايير التسليم على مستوى المؤسسات الكبرى
              </strong>{" "}
              لا ينبغي أن تقتصر على الشركات ذات الميزانيات الضخمة.
            </p>

            <p>
              اليوم، تُعد T-Mat Global شركة هندية رائدة{" "}
              <strong className="font-semibold text-brand-black">
                متخصصة بالكامل في DevSecOps
              </strong>
              ؛ فنحن لا نعتبر الأمان قسماً جانبياً ضمن استشارات تقنية عامة، بل هو
              جوهر أعمالنا بالكامل. نعمل مع الشركات النامية والمؤسسات في{" "}
              <strong className="font-semibold text-brand-black">
                الولايات المتحدة والإمارات ودول الخليج والمملكة المتحدة
              </strong>
              ، لدمج الأمان في خطوط أنابيب CI/CD، وتحصين بيئات السحابة
              وKubernetes، وأتمتة جمع أدلة الامتثال، وتوفير تغطية{" "}
              <strong className="font-semibold text-brand-black">
                DevSecOps مُدارة على مدار الساعة
              </strong>{" "}
              عبر مختلف المناطق الزمنية.
            </p>

            <p>
              وبصفتنا{" "}
              <strong className="font-semibold text-brand-black">
                شركة ناشئة معترفاً بها من DPIIT
              </strong>
              ، نجمع بين مرونة الشركات الناشئة وانضباط التسليم الذي اكتسبه فريقنا
              داخل البيئات المؤسسية الكبرى. هذا المزيج مقصود بعناية لتمكين
              الشركات النامية من الوصول إلى قدرات أمان مؤسسية دون الحاجة إلى
              ميزانيات أو فرق بحجم شركات Fortune 100.
            </p>
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-brand-grey py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                segments={[
                  { text: "أبرز", color: "black" },
                  { text: "إنجازاتنا", color: "green" },
                ]}
              />
              <ul className="mt-8 space-y-4">
                {ACCOMPLISHMENTS.map((item) => (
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
            </div>
            <div className="order-first lg:order-last">
              <Image
                src="/illustrations/accomplish.svg"
                alt="رسم توضيحي لفريق يحقق أهدافه"
                width={600}
                height={480}
                className="mx-auto h-auto w-full max-w-md"
              />
            </div>
          </div>
        </ScrollFadeIn>
      </section>

      <section className="bg-white py-20">
        <ScrollFadeIn className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <Image
                src="/illustrations/different.svg"
                alt="رسم توضيحي لتعاون الفريق"
                width={600}
                height={480}
                className="mx-auto h-auto w-full max-w-md"
              />
            </div>
            <div>
              <SectionHeading
                segments={[
                  { text: "ما الذي", color: "black" },
                  { text: "يميزنا", color: "green" },
                ]}
              />
              <p className="mt-6 font-body text-base leading-relaxed text-brand-black/70">
                تكتفي العديد من شركات الاستشارات بإضافة خدمات الأمان كملحق
                لأعمال تقنية المعلومات أو تطوير البرمجيات العامة. في T-Mat Global
                الأمر مختلف؛ فمجال DevSecOps هو كل ما نقوم به، وليس مجرد بند
                واحد يتنافس على الاهتمام مع عشرات الخدمات الأخرى.
              </p>
              <ul className="mt-8 space-y-4">
                {DIFFERENTIATORS.map((item) => (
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
            </div>
          </div>
        </ScrollFadeIn>
      </section>
    </>
  );
}
