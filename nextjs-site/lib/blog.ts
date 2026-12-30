import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type BlogLocale = "en" | "ar";

const POSTS_DIRS: Record<BlogLocale, string> = {
  en: path.join(process.cwd(), "content", "blog"),
  ar: path.join(process.cwd(), "content", "blog-ar"),
};

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  image: string;
  readingTime?: string;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

function readPostFile(slug: string, locale: BlogLocale = "en") {
  const filePath = path.join(POSTS_DIRS[locale], `${slug}.md`);
  const raw = fs.readFileSync(filePath, "utf8");
  return matter(raw);
}

export function getAllPostSlugs(locale: BlogLocale = "en"): string[] {
  const dir = POSTS_DIRS[locale];
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getAllPosts(locale: BlogLocale = "en"): PostMeta[] {
  const posts = getAllPostSlugs(locale).map((slug) => {
    const { data } = readPostFile(slug, locale);
    return {
      slug,
      title: data.title as string,
      date: data.date as string,
      description: data.description as string,
      tags: (data.tags as string[]) ?? [],
      image: data.image as string,
      readingTime: data.readingTime as string | undefined,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string, locale: BlogLocale = "en"): Post {
  const { data, content } = readPostFile(slug, locale);
  const bodyContent = content.replace(/^\s*#\s+[^\r\n]+(?:\r?\n)+/, "");
  const contentHtml = marked.parse(bodyContent, { async: false }) as string;

  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    description: data.description as string,
    tags: (data.tags as string[]) ?? [],
    image: data.image as string,
    readingTime: data.readingTime as string | undefined,
    contentHtml,
  };
}
