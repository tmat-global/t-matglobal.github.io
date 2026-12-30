import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/blog";

function formatDate(dateString: string, locale: "en" | "ar") {
  return new Date(dateString).toLocaleDateString(
    locale === "ar" ? "ar-AE" : "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );
}

export default function BlogCard({
  post,
  locale = "en",
}: {
  post: PostMeta;
  locale?: "en" | "ar";
}) {
  const isArabic = locale === "ar";
  const href = isArabic ? `/ar/blog/${post.slug}/` : `/blog/${post.slug}/`;

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-lg">
      <div className="relative aspect-video w-full">
        <Image
          src={post.image}
          alt={
            isArabic
              ? `صورة غلاف مقال "${post.title}"`
              : `Cover image for the article "${post.title}"`
          }
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6">
        <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-accent">
          {formatDate(post.date, locale)}
        </p>
        <h2 className="mt-2 font-heading text-xl font-bold uppercase leading-tight tracking-tight text-brand-black">
          {post.title}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/70">
          {post.description}
        </p>
        <Link
          href={href}
          className="mt-4 inline-block font-heading text-sm font-semibold uppercase tracking-wide text-brand-accent hover:underline"
        >
          {isArabic ? "اقرأ المقال" : "Read More"}{" "}
          <span className="inline-block rtl:rotate-180">&rarr;</span>
        </Link>
      </div>
    </div>
  );
}
