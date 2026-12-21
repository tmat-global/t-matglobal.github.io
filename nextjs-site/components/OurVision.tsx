import Image from "next/image";
import { Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";

const VISION_ITEMS = [
  "Making security a default in every software delivery pipeline",
  "Putting India on the map for pure-play DevSecOps",
  "Fortune 100 ecosystem standards for businesses of every size",
  "Continuous learning and certification across the team",
  "Expanding across US, UAE, and UK markets",
  "24/7 reliability our clients can build on",
];

const ARABIC_VISION_ITEMS = [
  "جعل الأمان ركيزة افتراضية في كل خط تسليم برمجيات",
  "ترسيخ مكانة الهند كمركز رائد لخدمات DevSecOps المتخصصة",
  "توفير معايير منظومة شركات Fortune 100 للشركات بمختلف أحجامها",
  "التعلم المستمر والحصول على الشهادات المهنية عبر كامل الفريق",
  "التوسع في أسواق الولايات المتحدة والإمارات والمملكة المتحدة",
  "موثوقية على مدار الساعة يمكن لعملائنا البناء عليها",
];

export default function OurVision({
  locale = "en",
}: {
  locale?: "en" | "ar";
}) {
  const isArabic = locale === "ar";
  const items = isArabic ? ARABIC_VISION_ITEMS : VISION_ITEMS;

  return (
    <section className="bg-brand-green py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn>
          <SectionHeading
            align="center"
            className="mb-16"
            segments={[
              {
                text: isArabic ? "رؤيتنا" : "OUR VISION",
                color: "black",
              },
            ]}
          />
        </ScrollFadeIn>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <li key={item}>
              <ScrollFadeIn delayMs={(i % 2) * 90} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <Check className="h-4 w-4 text-brand-accent" strokeWidth={3} />
                </span>
                <span className="font-body text-base text-brand-black">{item}</span>
              </ScrollFadeIn>
            </li>
          ))}
        </ul>

        <ScrollFadeIn className="mx-auto mt-16 flex h-28 w-28 items-center justify-center rounded-2xl bg-white p-5 shadow-lg">
          <Image
            src="/logo.png"
            alt={isArabic ? "شعار T-Mat Global" : "T-Mat Global logo"}
            width={72}
            height={72}
          />
        </ScrollFadeIn>
      </div>
    </section>
  );
}
