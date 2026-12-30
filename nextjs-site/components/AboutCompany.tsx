import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";

export default function AboutCompany({
  locale = "en",
}: {
  locale?: "en" | "ar";
}) {
  const isArabic = locale === "ar";

  return (
    <section className="bg-white py-20">
      <ScrollFadeIn className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          className="mb-10"
          segments={[
            { text: isArabic ? "عن" : "ABOUT THE", color: "black" },
            { text: isArabic ? "الشركة" : "COMPANY", color: "green" },
          ]}
        />

        <p className="font-body text-xl font-bold text-brand-black">
          {isArabic
            ? "نحن T-Mat Global Technologies، شركة هندية متخصصة بالكامل في خدمات DevSecOps."
            : "We are T-Mat Global Technologies, India's dedicated pure-play DevSecOps company."}
        </p>

        {isArabic ? (
          <p className="mt-6 text-justify font-body text-base leading-relaxed text-brand-black/80">
            تأسست شركتنا على يد مهندس معتمد بشهادة{" "}
            <strong className="font-semibold text-brand-black">
              AWS DevOps Professional
            </strong>{" "}
            عمل سابقاً كمهندس DevOps مؤسسي في{" "}
            <strong className="font-semibold text-brand-black">
              T-Mobile USA
            </strong>
            ، لننقل{" "}
            <strong className="font-semibold text-brand-black">
              معايير التسليم الخاصة بمنظومة شركات Fortune 100
            </strong>{" "}
            إلى الشركات النامية في الولايات المتحدة والإمارات والمملكة المتحدة. من تأمين خطوط أنابيب CI/CD إلى تشغيل{" "}
            <strong className="font-semibold text-brand-black">
              العمليات السحابية المُدارة على مدار الساعة
            </strong>
            ، نجعل الأمان ميزة أصيلة في طريقة إطلاق عملائنا للبرمجيات، لا مجرد خطوة لاحقة. وبصفتنا{" "}
            <strong className="font-semibold text-brand-black">
              شركة ناشئة معترف بها من DPIIT
            </strong>
            ، نجمع بين مرونة الشركات الناشئة وانضباط المؤسسات الكبرى.
          </p>
        ) : (
          <p className="mt-6 text-justify font-body text-base leading-relaxed text-brand-black/80">
            Founded by an{" "}
            <strong className="font-semibold text-brand-black">
              AWS DevOps Professional certified engineer
            </strong>{" "}
            who previously worked as an enterprise DevOps engineer at{" "}
            <strong className="font-semibold text-brand-black">
              T-Mobile USA
            </strong>
            , we bring{" "}
            <strong className="font-semibold text-brand-black">
              Fortune 100 ecosystem delivery standards
            </strong>{" "}
            to growing businesses in the US, UAE, and UK. From securing CI/CD
            pipelines to running{" "}
            <strong className="font-semibold text-brand-black">
              24/7 managed cloud operations
            </strong>
            , we make security a built-in feature of how our clients ship
            software, not an afterthought. As a{" "}
            <strong className="font-semibold text-brand-black">
              DPIIT-recognized startup
            </strong>
            , we combine startup agility with enterprise discipline.
          </p>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={isArabic ? "/ar/about" : "/about"}
            className="block w-full rounded bg-brand-green px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-green-dark sm:inline-block sm:w-auto"
          >
            {isArabic ? "اقرأ المزيد" : "Read More"}
          </Link>
          <Link
            href={isArabic ? "/ar/gcc/" : "/gcc/"}
            className="block w-full rounded border-2 border-brand-black px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-black hover:text-white sm:inline-block sm:w-auto"
          >
            {isArabic ? "حلول دول الخليج" : "GCC Enterprise Solutions"}
          </Link>
        </div>
      </ScrollFadeIn>
    </section>
  );
}
