import type { Metadata } from "next";

const SITE_URL = "https://www.t-matglobal.com";
const DEFAULT_OG_IMAGE = "/og-image.png";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  locale?: string;
  bilingual?: boolean;
}

export function seoMeta({
  title,
  description,
  path,
  image,
  locale = "en_US",
  bilingual = true,
}: SeoOptions): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const img = image ?? DEFAULT_OG_IMAGE;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const isArabic = normalizedPath === "/ar" || normalizedPath.startsWith("/ar/");
  const englishPath = isArabic
    ? normalizedPath.replace(/^\/ar/, "") || "/"
    : normalizedPath;
  const arabicPath = isArabic
    ? normalizedPath
    : `/ar${normalizedPath === "/" ? "/" : normalizedPath}`;

  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  return {
    alternates: {
      canonical: canonicalUrl,
      ...(bilingual
        ? {
            languages: {
              en: `${SITE_URL}${englishPath}`,
              ar: `${SITE_URL}${arabicPath}`,
              "x-default": `${SITE_URL}${englishPath}`,
            },
          }
        : {}),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "T-Mat Global",
      type: "website",
      locale,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img],
    },
  };
}
