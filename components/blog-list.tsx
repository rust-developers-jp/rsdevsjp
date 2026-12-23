"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Pen, Search, X } from "lucide-react";
import { BlogAuthor } from "@/components/blog-author";
import { cn } from "@/lib/utils";

export type BlogListItem = {
  slug: string;
  title: string;
  date: string;
  formattedDate: string;
  author: string;
  authorAvatar?: string;
  description: string;
  thumbnailSrc: string;
  tags: string[];
  draft: boolean;
};

export type BlogTagItem = {
  name: string;
  count: number;
};

type BlogListProps = {
  posts: BlogListItem[];
  tags: BlogTagItem[];
};

type BlogListViewProps = BlogListProps & {
  selectedTag: string | null;
  query: string;
  onSelectTag?: (tag: string | null) => void;
  onQueryChange?: (query: string) => void;
  onClearFilters?: () => void;
};

type TagButtonProps = {
  label: string;
  isSelected: boolean;
  variant: "filter" | "post";
  onClick: () => void;
};

function TagButton({ label, isSelected, variant, onClick }: TagButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={cn(
        "inline-flex max-w-full items-center justify-center rounded-4xl text-center transition-colors wrap-break-word",
        variant === "filter"
          ? "min-h-8 gap-1.5 px-3 py-1 text-xs font-medium sm:min-h-9 sm:px-3.5 sm:text-sm"
          : "border px-2.5 py-0.5 text-xs",
        isSelected
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
      )}
    >
      <span>{label}</span>
    </button>
  );
}

type BlogPostCardProps = {
  post: BlogListItem;
  selectedTag: string | null;
  onSelectTag?: (tag: string | null) => void;
};

function BlogPostCard({ post, selectedTag, onSelectTag }: BlogPostCardProps) {
  return (
    <article className="grid grid-cols-1 gap-3 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-0">
      <div className="order-1 min-w-0 md:order-2 md:py-2 md:pl-10">
        <Link href={`/blog/${post.slug}`} className="group block min-w-0">
          <div className="mb-3.5 overflow-hidden rounded-lg border border-border bg-muted/30 sm:mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.thumbnailSrc}
              alt={post.title}
              width={1200}
              height={630}
              loading="lazy"
              className="aspect-[1200/630] w-full max-w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
            />
          </div>

          <h2 className="mb-0 text-[clamp(1.25rem,1.1rem+0.9vw,1.875rem)] leading-tight font-bold tracking-tight text-foreground wrap-break-word md:mb-4">
            {post.title}
          </h2>

          {post.description && (
            <p className="hidden text-sm leading-relaxed text-muted-foreground wrap-break-word md:block md:text-base">
              {post.description}
            </p>
          )}
        </Link>
      </div>

      <div className="order-2 flex min-w-0 flex-col gap-2 md:order-1 md:gap-2.5 md:border-r md:border-border md:py-2 md:pr-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 md:flex-col md:items-start md:gap-2.5">
          <time
            dateTime={post.date}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground sm:text-sm"
          >
            {post.formattedDate}
          </time>
          <BlogAuthor
            name={post.author}
            avatarUrl={post.authorAvatar}
            className="text-xs sm:text-sm"
            fallbackIcon={<Pen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
          />
          {post.draft && (
            <span className="w-fit rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-amber-900">
              DRAFT
            </span>
          )}
        </div>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 md:mt-1 md:items-start md:gap-2">
            {post.tags.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <TagButton
                  key={tag}
                  label={tag}
                  isSelected={isSelected}
                  variant="post"
                  onClick={() => onSelectTag?.(isSelected ? null : tag)}
                />
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

function BlogListView({
  posts,
  tags,
  selectedTag,
  query,
  onSelectTag,
  onQueryChange,
  onClearFilters,
}: BlogListViewProps) {
  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchable = [
        post.title,
        post.description,
        post.author,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });
  }, [posts, selectedTag, normalizedQuery]);

  return (
    <div>
      {posts.length > 0 && (
        <div className="mb-8 flex flex-col flex-col-reverse gap-3 sm:mb-10 sm:gap-4 md:flex-row md:items-start md:justify-between">
          <div
            className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2"
            role="group"
            aria-label="タグで絞り込み"
          >
            <TagButton
              label="すべて"
              isSelected={selectedTag === null}
              variant="filter"
              onClick={() => onSelectTag?.(null)}
            />

            {tags.map((tag) => {
              const isSelected = selectedTag === tag.name;
              return (
                <TagButton
                  key={tag.name}
                  label={tag.name}
                  isSelected={isSelected}
                  variant="filter"
                  onClick={() => onSelectTag?.(isSelected ? null : tag.name)}
                />
              );
            })}
          </div>

          <div className="relative w-full min-w-0 shrink-0 md:w-56">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground sm:left-3 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange?.(event.target.value)}
              placeholder="記事を検索..."
              aria-label="ブログ記事を検索"
              className="h-8 w-full rounded-4xl border border-border bg-background pr-8 pl-8 text-base text-foreground placeholder:text-muted-foreground focus:border-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/20 sm:h-9 sm:pr-9 sm:pl-9 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange?.("")}
                aria-label="検索をクリア"
                className="absolute top-1/2 right-0 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground sm:h-9 sm:w-9"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground sm:p-10">
          まだ記事がありません。
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground sm:p-10">
          <p className="mb-3">条件に一致する記事が見つかりませんでした。</p>
          <button
            type="button"
            onClick={() => onClearFilters?.()}
            className="inline-flex min-h-11 items-center rounded-md border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted lg:min-h-8 lg:px-3 lg:py-1.5 pointer-coarse:min-h-11"
          >
            すべての記事を表示
          </button>
        </div>
      ) : (
        <div className="space-y-10 md:space-y-16">
          {filteredPosts.map((post) => (
            <BlogPostCard
              key={post.slug}
              post={post}
              selectedTag={selectedTag}
              onSelectTag={onSelectTag}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function BlogListInner({ posts, tags }: BlogListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");

  const rawTag = searchParams.get("tag");
  const selectedTag = rawTag && rawTag.trim() ? rawTag.trim() : null;

  const updateTagParam = (tag: string | null) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (tag) {
      nextParams.set("tag", tag);
    } else {
      nextParams.delete("tag");
    }
    const nextQuery = nextParams.toString();
    router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
      scroll: false,
    });
  };

  const handleClearFilters = () => {
    setQuery("");
    if (selectedTag !== null) {
      updateTagParam(null);
    }
  };

  return (
    <BlogListView
      posts={posts}
      tags={tags}
      selectedTag={selectedTag}
      query={query}
      onSelectTag={updateTagParam}
      onQueryChange={setQuery}
      onClearFilters={handleClearFilters}
    />
  );
}

export function BlogList({ posts, tags }: BlogListProps) {
  return (
    <Suspense
      fallback={
        <BlogListView
          posts={posts}
          tags={tags}
          selectedTag={null}
          query=""
        />
      }
    >
      <BlogListInner posts={posts} tags={tags} />
    </Suspense>
  );
}
