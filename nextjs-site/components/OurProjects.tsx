import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { projects } from "@/data/projects";

const arabicCaptions: Record<string, string> = {
  "hotel-ops":
    "خطوط أنابيب CI/CD وبنية سحابية وعمليات أمان مُدارة على مدار الساعة لمنصة عمليات فندقية متعددة الفروع",
  healthcare:
    "تطوير وتسليم آمن متكامل لمنصة إدارة مستشفيات بصفتنا الشريك التقني لتطوير البرمجيات للعميل",
  erp:
    "تطوير ونشر وتشغيل مُدار شامل لنظام تخطيط موارد المؤسسات (ERP) الصناعي لعميل دولي",
  lims:
    "تصميم وبناء وتسليم آمن لمنصة إدارة معلومات المختبرات الطبية لعميل في قطاع البرمجيات الصحية",
};

export default function OurProjects({
  locale = "en",
}: {
  locale?: "en" | "ar";
}) {
  const isArabic = locale === "ar";

  return (
    <section className="bg-brand-green py-20">
      <ScrollFadeIn className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          className="mb-6"
          segments={[
            {
              text: isArabic ? "مشاريعنا" : "OUR PROJECTS",
              color: "black",
            },
          ]}
        />

        <p className="mx-auto max-w-2xl font-body text-base leading-relaxed text-brand-black/80">
          {isArabic
            ? "من بناء منصات متكاملة بصفتنا شريك تطوير موثوق، إلى تأمينها وتشغيلها في بيئة الإنتاج، إليكم نماذج من أعمالنا الفعلية."
            : "From building complete platforms as a trusted development partner to securing and operating them in production, here’s where our work runs live."}
        </p>

        <Link
          href={isArabic ? "/ar/our-work" : "/our-work"}
          className="mt-8 block w-full rounded border-2 border-brand-black px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-black hover:text-white sm:inline-block sm:w-auto"
        >
          {isArabic ? "عرض المزيد" : "View More"}
        </Link>

        <div className="mt-14 grid grid-cols-1 gap-8 text-start sm:grid-cols-2">
          {projects.map((project, i) => (
            <ScrollFadeIn
              key={project.slug}
              delayMs={(i % 2) * 100}
              className="overflow-hidden rounded-lg bg-white shadow-xl"
            >
              <div className="flex items-center gap-2 bg-brand-black px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                <div className="ms-3 h-5 flex-1 rounded bg-white/10" />
              </div>

              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.image}
                  alt={
                    isArabic
                      ? `لقطة شاشة للوحة تحكم منصة ${project.name}`
                      : `Dashboard screenshot of the ${project.name} platform`
                  }
                  fill
                  className="object-cover"
                />
              </div>

              <div className="px-5 py-4">
                <p className="font-heading text-base font-bold uppercase tracking-wide text-brand-black">
                  {project.name}
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-brand-black/70">
                  {isArabic
                    ? arabicCaptions[project.slug] ?? project.caption
                    : project.caption}
                </p>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </ScrollFadeIn>
    </section>
  );
}
