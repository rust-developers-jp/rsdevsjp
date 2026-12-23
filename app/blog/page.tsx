import type { Metadata } from "next";
import { BlogList, type BlogListItem, type BlogTagItem } from "@/components/blog-list";
import {
  formatBlogDate,
  getAllPosts,
  getAuthorAvatarUrl,
  getPostThumbnailUrl,
  resolveBlogAssetUrl,
} from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Rust Developers JPのブログ記事一覧です。コミュニティの活動やRustに関する話題をお届けします。",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const tagCounts = new Map<string, number>();
  const listItems: BlogListItem[] = posts.map((post) => {
    for (const tag of post.tags) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }

    return {
      slug: post.slug,
      title: post.title,
      date: post.date,
      formattedDate: formatBlogDate(post.date),
      author: post.author,
      authorAvatar: getAuthorAvatarUrl(post.author),
      description: post.description,
      thumbnailSrc: resolveBlogAssetUrl(getPostThumbnailUrl(post)),
      tags: post.tags,
      draft: post.draft,
    };
  });

  const tags: BlogTagItem[] = Array.from(tagCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count;
      }
      return a.name.localeCompare(b.name, "ja");
    });

  return (
    <div>
      <div className="mb-12">
        <h1 className="mb-5 text-3xl font-bold tracking-tight md:text-5xl">
          ブログ
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          コミュニティの活動やRustに関する話題をお届けします。
        </p>
      </div>

      <BlogList posts={listItems} tags={tags} />
    </div>
  );
}
