import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "المدونة التقنية في DevOps وأمان السحابة",
  description:
    "مقالات تقنية وأدلة عملية حول DevOps والحوسبة السحابية وDevSecOps والأمن السيبراني.",
  alternates: {
    canonical: "https://www.t-matglobal.com/ar/blog/",
    languages: {
      en: "https://www.t-matglobal.com/blog/",
      ar: "https://www.t-matglobal.com/ar/blog/",
      "x-default": "https://www.t-matglobal.com/blog/",
    },
  },
};

export default function ArabicBlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHero firstWord="المدونة" restOfTitle="التقنية" bgVariant="feed" />
      <section className="bg-brand-grey py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-center font-body text-base text-brand-black/70">
            استكشف مقالات T-Mat Global حول DevOps وأمان السحابة وDevSecOps وهندسة البنية التحتية. تُنشر المقالات الكاملة حالياً باللغة الإنجليزية.
          </p>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3" dir="ltr">
            {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>
    </>
  );
}
