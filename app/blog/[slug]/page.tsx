import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, User } from "lucide-react";
import { BlogAuthor } from "@/components/blog-author";
import {
  formatBlogDate,
  getAllPosts,
  getAuthorAvatarUrl,
  getPostBySlug,
  getPostThumbnailUrl,
} from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const thumbnailUrl = getPostThumbnailUrl(post);

  return {
    title: post.title,
    description: post.description || undefined,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.description || undefined,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url: `/blog/${post.slug}/`,
      images: [thumbnailUrl],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description || undefined,
      images: [thumbnailUrl],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const fileStem = post.fileName.replace(/\.mdx$/, "");
  const { default: PostContent } = await import(`@/blog/${fileStem}.mdx`);
  const authorAvatar = getAuthorAvatarUrl(post.author);

  return (
    <div>
      <Link
        href="/blog"
        className="mb-6 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:mb-8"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        ブログ一覧へ戻る
      </Link>

      <article>
        <header className="mb-10 sm:mb-14">
          <h1 className="mb-5 text-[clamp(1.75rem,1.25rem+2.5vw,3rem)] leading-tight font-bold tracking-tight text-foreground wrap-break-word">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <time
              dateTime={post.date}
              className="inline-flex items-center gap-1.5 font-mono"
            >
              {formatBlogDate(post.date)}
            </time>
            <BlogAuthor
              name={post.author}
              avatarUrl={authorAvatar}
              fallbackIcon={<User className="h-4 w-4 shrink-0" aria-hidden="true" />}
            />
            {post.draft && (
              <span className="rounded bg-amber-100 px-2 py-0.5 font-mono text-xs font-medium text-amber-900">
                DRAFT
              </span>
            )}
          </div>
        </header>

        <div className="min-w-0 wrap-break-word">
          <PostContent />
        </div>
      </article>
    </div>
  );
}
