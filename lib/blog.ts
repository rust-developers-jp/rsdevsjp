import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { isExternalUrl } from "@/lib/utils";

const BLOG_DIR = path.join(process.cwd(), "blog");

export type BlogPost = {
  slug: string;
  fileName: string;
  title: string;
  date: string;
  author: string;
  description: string;
  thumbnail?: string;
  tags: string[];
  draft: boolean;
};

export function resolveBlogAssetUrl(src: string): string {
  if (isExternalUrl(src)) {
    return src;
  }
  const basePath = process.env.NEXT_PUBLIC_URL_PREFIX || "";
  return `${basePath}${src}`;
}

const AUTHOR_AVATARS: Record<string, string> = {
  "Kai Tomotake": "https://avatars.githubusercontent.com/u/246628304?v=4",
};

export function getAuthorAvatarUrl(author: string): string | undefined {
  return AUTHOR_AVATARS[author];
}

export function getPostThumbnailUrl(post: BlogPost): string {
  return post.thumbnail ?? `/blog/og/${post.slug}.png`;
}

function formatUtcDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizeDate(value: unknown, fileName: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return formatUtcDate(value);
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    const ymdMatch = trimmed.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (ymdMatch) {
      const year = ymdMatch[1];
      const month = ymdMatch[2].padStart(2, "0");
      const day = ymdMatch[3].padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return formatUtcDate(parsed);
    }
  }

  throw new Error(
    `Invalid or missing "date" in blog/${fileName} frontmatter. Use YYYY-MM-DD format.`
  );
}

function validateSlug(slug: string, fileName: string): string {
  const trimmed = slug.trim();
  if (
    !trimmed ||
    trimmed === "." ||
    trimmed === ".." ||
    trimmed.includes("/") ||
    trimmed.includes("\\")
  ) {
    throw new Error(`Invalid slug "${slug}" in blog/${fileName}.`);
  }
  return trimmed;
}

export function formatBlogDate(date: string): string {
  const match = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    return date;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return `${year}年${month}月${day}日`;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const entries = fs.readdirSync(BLOG_DIR, { withFileTypes: true });
  const posts: BlogPost[] = [];
  const seenSlugs = new Set<string>();
  const isProduction = process.env.NODE_ENV === "production";

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".mdx")) {
      continue;
    }

    const fileName = entry.name;
    const filePath = path.join(BLOG_DIR, fileName);
    const source = fs.readFileSync(filePath, "utf8");
    const { data } = matter(source);

    const draft = Boolean(data.draft);
    if (isProduction && draft) {
      continue;
    }

    if (typeof data.title !== "string" || !data.title.trim()) {
      throw new Error(`Missing required "title" in blog/${fileName} frontmatter.`);
    }

    if (typeof data.author !== "string" || !data.author.trim()) {
      throw new Error(`Missing required "author" in blog/${fileName} frontmatter.`);
    }

    const rawSlug =
      typeof data.slug === "string" && data.slug.trim()
        ? data.slug
        : fileName.slice(0, -".mdx".length);
    const slug = validateSlug(rawSlug, fileName);

    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate blog slug "${slug}" found in blog/${fileName}.`);
    }
    seenSlugs.add(slug);

    const date = normalizeDate(data.date, fileName);
    const description =
      typeof data.description === "string" ? data.description.trim() : "";
    const rawThumbnail =
      typeof data.thumbnail === "string" ? data.thumbnail.trim() : "";
    const thumbnail =
      rawThumbnail && /^(https?:\/\/|\/(?!\/))/.test(rawThumbnail)
        ? rawThumbnail
        : undefined;
    const tags = Array.isArray(data.tags)
      ? data.tags
          .filter((tag): tag is string => typeof tag === "string" && tag.trim().length > 0)
          .map((tag) => tag.trim())
      : [];

    posts.push({
      slug,
      fileName,
      title: data.title.trim(),
      date,
      author: data.author.trim(),
      description,
      thumbnail,
      tags,
      draft,
    });
  }

  return posts.sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) {
      return dateCompare;
    }
    return a.slug.localeCompare(b.slug);
  });
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
