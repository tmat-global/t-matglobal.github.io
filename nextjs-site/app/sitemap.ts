import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { getAllPosts } from "@/lib/blog";

const SITE_URL = "https://www.t-matglobal.com";

function route(url: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly"): MetadataRoute.Sitemap[number] {
  const englishPath = url.replace(SITE_URL, "");
  const arabicPath = `/ar${englishPath === "/" ? "/" : englishPath}`;
  return {
    url,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        en: url,
        ar: `${SITE_URL}${arabicPath}`,
        "x-default": url,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/services/", 0.9, "weekly"],
    ["/gcc/", 0.85, "weekly"],
    ["/our-work/", 0.8, "monthly"],
    ["/vaultrak/", 0.9, "weekly"],
    ["/about/", 0.7, "monthly"],
    ["/contact/", 0.7, "monthly"],
    ["/schedule-demo/", 0.7, "monthly"],
    ["/careers/", 0.4, "monthly"],
    ["/privacy-policy/", 0.2, "yearly"],
    ["/terms-conditions/", 0.2, "yearly"],
    ["/blog/", 0.7, "weekly"],
  ];

  const staticRoutes = staticPaths.flatMap(([path, priority, frequency]) => {
    const english = route(`${SITE_URL}${path}`, priority, frequency);
    const arabicPath = `/ar${path === "/" ? "/" : path}`;
    return [
      english,
      {
        ...english,
        url: `${SITE_URL}${arabicPath}`,
        alternates: {
          languages: {
            en: `${SITE_URL}${path}`,
            ar: `${SITE_URL}${arabicPath}`,
            "x-default": `${SITE_URL}${path}`,
          },
        },
      },
    ];
  });

  const serviceRoutes = services.flatMap((service) => {
    const path = `/services/${service.slug}/`;
    return [
      route(`${SITE_URL}${path}`, 0.8),
      {
        url: `${SITE_URL}/ar${path}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: {
          languages: {
            en: `${SITE_URL}${path}`,
            ar: `${SITE_URL}/ar${path}`,
            "x-default": `${SITE_URL}${path}`,
          },
        },
      },
    ];
  });

  const posts = getAllPosts("en");
  const blogRoutes = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const arabicPosts = getAllPosts("ar");
  const arabicBlogRoutes = arabicPosts.map((post) => ({
    url: `${SITE_URL}/ar/blog/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...arabicBlogRoutes];
}
