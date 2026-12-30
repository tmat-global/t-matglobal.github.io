import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";
import { getAllPosts } from "@/lib/blog";
import { seoMeta } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

const TITLE = "المدونة التقنية في DevOps وأمان السحابة";
const DESCRIPTION =
  "مقالات تقنية وأدلة عملية حول DevOps وDevSecOps وأمان السحابة وKubernetes وأمان التطبيقات للمؤسسات في دول الخليج والهند.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...seoMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: "/ar/blog/",
    locale: "ar_AE",
  }),
};

export default function ArabicBlogPage() {
  const posts = getAllPosts("ar");
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "/ar/" },
    { name: "المدونة", url: "/ar/blog/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero firstWord="المدونة" restOfTitle="التقنية" bgVariant="feed" />
      <section className="bg-brand-grey py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mx-auto mb-12 max-w-3xl text-center font-body text-base leading-relaxed text-brand-black/75">
            أدلة ومقالات هندسية متخصصة حول تأمين خطوط أنابيب CI/CD، وأمان
            السحابة وKubernetes، وأمان التطبيقات وواجهات API للمؤسسات في دول
            الخليج والهند.
          </p>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} locale="ar" />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-lg bg-white p-10 text-center shadow-sm">
              <p className="font-heading text-lg font-bold text-brand-black">
                لا توجد مقالات عربية منشورة حالياً
              </p>
              <p className="mt-3 font-body text-sm text-brand-black/70">
                يمكنكم استعراض مقالاتنا التقنية باللغة الإنجليزية ريثما يتم نشر
                المزيد من المقالات العربية.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
