"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, User } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";
import { Shield, GlowBlob, BlurDefs } from "@/components/illustrations/parts";
import { testimonials } from "@/data/testimonials";

export default function TestimonialCarousel({
  locale = "en",
}: {
  locale?: "en" | "ar";
}) {
  const isArabic = locale === "ar";
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];

  const prev = () =>
    setIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((current) => (current + 1) % testimonials.length);

  return (
    <section className="relative overflow-hidden py-20">
      <Image
        src="/heroes/about.jpg"
        alt=""
        fill
        className="scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/85" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn>
          <SectionHeading
            align="center"
            className="mb-16"
            segments={[
              {
                text: isArabic ? "آراء عملائنا" : "WHAT OUR CLIENTS SAY",
                color: "white",
              },
            ]}
          />
        </ScrollFadeIn>

        <div className="mx-auto flex max-w-4xl items-center justify-center gap-6 lg:gap-10">
          <div className="relative hidden shrink-0 lg:block" aria-hidden="true">
            <svg viewBox="0 0 220 220" className="h-40 w-40 illo-float">
              <BlurDefs />
              <GlowBlob cx={110} cy={110} r={80} opacity={0.35} />
              <Shield cx={110} cy={112} scale={0.8} />
            </svg>
          </div>

          <ScrollFadeIn delayMs={120} className="relative w-full max-w-2xl">
            {testimonials.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label={isArabic ? "التوصية السابقة" : "Previous testimonial"}
                  className="absolute start-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-accent shadow-lg transition-transform hover:scale-105 sm:-start-4 sm:-translate-x-1/2 rtl:sm:translate-x-1/2"
                >
                  <ChevronLeft className="h-6 w-6 rtl:rotate-180" />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label={isArabic ? "التوصية التالية" : "Next testimonial"}
                  className="absolute end-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-accent shadow-lg transition-transform hover:scale-105 sm:-end-4 sm:translate-x-1/2 rtl:sm:-translate-x-1/2"
                >
                  <ChevronRight className="h-6 w-6 rtl:rotate-180" />
                </button>
              </>
            ) : null}

            <div className="relative overflow-hidden rounded-lg bg-white px-8 py-14 text-center shadow-xl sm:px-16">
              <Quote
                className="absolute left-4 top-4 h-12 w-12 text-brand-accent/30 sm:h-16 sm:w-16"
                fill="currentColor"
              />
              <Quote
                className="absolute bottom-4 right-4 h-12 w-12 rotate-180 text-brand-accent/30 sm:h-16 sm:w-16"
                fill="currentColor"
              />

              <div className="relative z-10 flex flex-col items-center">
                {testimonial.logo ? (
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-1 ring-brand-black/10">
                    <Image
                      src={testimonial.logo}
                      alt={
                        isArabic
                          ? (testimonial.arabicLogoAlt ?? testimonial.logoAlt ?? "")
                          : (testimonial.logoAlt ?? "")
                      }
                      width={96}
                      height={96}
                      className="h-full w-full object-contain p-1"
                    />
                  </div>
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-grey">
                    <User className="h-10 w-10 text-brand-black/40" />
                  </div>
                )}

                <p className="mt-5 font-heading text-lg font-bold text-brand-black">
                  {isArabic ? (testimonial.arabicName ?? testimonial.name) : testimonial.name}
                </p>
                <p className="mt-1 font-heading text-xs font-semibold uppercase tracking-wider text-brand-black/50">
                  {isArabic ? (testimonial.arabicRole ?? testimonial.role) : testimonial.role}
                </p>

                <p className="mt-6 max-w-md font-body text-base italic leading-relaxed text-brand-black/60">
                  &ldquo;
                  {isArabic ? (testimonial.arabicQuote ?? testimonial.quote) : testimonial.quote}
                  &rdquo;
                </p>
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        {testimonials.length > 1 ? (
          <div className="mt-8 flex items-center justify-center gap-3">
            {testimonials.map((item, dotIndex) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(dotIndex)}
                aria-label={
                  isArabic
                    ? `عرض توصية ${item.arabicName ?? item.name}`
                    : `Show testimonial from ${item.name}`
                }
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  dotIndex === index ? "bg-brand-green" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
