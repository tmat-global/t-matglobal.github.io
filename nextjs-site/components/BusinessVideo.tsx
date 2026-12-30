import ScrollFadeIn from "@/components/illustrations/ScrollFadeIn";

const YOUTUBE_VIDEO_ID = process.env.NEXT_PUBLIC_YOUTUBE_VIDEO_ID ?? "";
const YOUTUBE_CHANNEL_URL = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL ?? "";

export default function BusinessVideo({
  locale = "en",
}: {
  locale?: "en" | "ar";
}) {
  if (!YOUTUBE_VIDEO_ID) {
    return null;
  }

  const isArabic = locale === "ar";

  return (
    <section className="bg-brand-grey py-20">
      <ScrollFadeIn className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-brand-black sm:text-4xl">
          {isArabic ? "فيديو تعريفي بالشركة" : "Business Video"}
        </h2>

        <div className="mt-10 rounded-lg bg-brand-green p-4 sm:p-8">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
              title={
                isArabic
                  ? "فيديو تعريفي بشركة T-Mat Global"
                  : "T-Mat Global business video"
              }
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {YOUTUBE_CHANNEL_URL ? (
          <>
            <p className="mt-8 font-body text-base text-brand-black/70">
              {isArabic
                ? "لمشاهدة المزيد من الفيديوهات، يمكنكم زيارة قناتنا على يوتيوب"
                : "For more videos you can check out our YouTube channel"}
            </p>

            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block w-full rounded bg-brand-green px-8 py-4 text-center font-heading text-sm font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-green-dark sm:inline-block sm:w-auto"
            >
              {isArabic ? "عرض المزيد" : "View More"}
            </a>
          </>
        ) : null}
      </ScrollFadeIn>
    </section>
  );
}
