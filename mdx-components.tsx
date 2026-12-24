import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn, getExternalLinkProps, withBasePath } from "@/lib/utils";

function MdxLink({
  href = "",
  className,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  const linkClassName = cn(
    "font-medium text-[#c85100] underline decoration-[#f66a00]/50 underline-offset-4 transition-colors [overflow-wrap:anywhere] hover:decoration-[#f66a00]",
    className
  );

  if (href.startsWith("/")) {
    return <Link href={href} className={linkClassName} {...props} />;
  }

  return (
    <a
      href={href}
      className={linkClassName}
      {...getExternalLinkProps(href)}
      {...props}
    />
  );
}

const components: MDXComponents = {
  h1: ({ className, ...props }) => (
    <h1
      className={cn(
        "mt-10 mb-5 scroll-mt-20 border-t border-dashed border-border pt-8 text-[clamp(1.5rem,1.25rem+1vw,1.875rem)] leading-tight font-bold tracking-tight text-foreground wrap-break-word first-of-type:border-t-0 first-of-type:pt-0",
        className
      )}
      {...props}
    />
  ),
  h2: ({ className, ...props }) => (
    <h2
      className={cn(
        "mt-12 mb-4 scroll-mt-20 text-xl font-bold tracking-tight text-foreground wrap-break-word",
        className
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }) => (
    <h3
      className={cn(
        "mt-8 mb-3 scroll-mt-20 text-lg font-semibold tracking-tight text-foreground wrap-break-word",
        className
      )}
      {...props}
    />
  ),
  h4: ({ className, ...props }) => (
    <h4
      className={cn(
        "mt-6 mb-2 scroll-mt-20 text-lg font-semibold text-foreground wrap-break-word",
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }) => (
    <p
      className={cn("my-4 text-base leading-8 text-foreground/90 wrap-break-word", className)}
      {...props}
    />
  ),
  a: MdxLink,
  ul: ({ className, ...props }) => (
    <ul
      className={cn(
        "my-4 list-disc space-y-2 pl-6 text-foreground/90 [&.contains-task-list]:list-none [&.contains-task-list]:pl-1",
        className
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(
        "my-4 list-decimal space-y-2 pl-6 text-foreground/90",
        className
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }) => (
    <li
      className={cn(
        "leading-7 wrap-break-word marker:text-foreground/90 [&>ol]:my-2 [&>p]:my-1 [&>ul]:my-2",
        className
      )}
      {...props}
    />
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        "my-6 border-l-4 border-[#f66a00]/70 bg-muted/60 px-4 py-3 text-foreground/85 wrap-break-word sm:px-5 [&>p]:my-1",
        className
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }) => (
    <hr
      className={cn("my-10 border-t border-dashed border-border", className)}
      {...props}
    />
  ),
  strong: ({ className, ...props }) => (
    <strong className={cn("font-semibold text-foreground", className)} {...props} />
  ),
  em: ({ className, ...props }) => (
    <em className={cn("italic", className)} {...props} />
  ),
  del: ({ className, ...props }) => (
    <del
      className={cn("text-muted-foreground line-through", className)}
      {...props}
    />
  ),
  table: ({ className, ...props }) => (
    <div
      tabIndex={0}
      className="my-6 max-w-full min-w-0 overflow-x-auto rounded-md border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <table
        className={cn("w-full border-collapse text-left text-sm", className)}
        {...props}
      />
    </div>
  ),
  thead: ({ className, ...props }) => (
    <thead className={cn("bg-muted/70", className)} {...props} />
  ),
  tbody: ({ className, ...props }) => (
    <tbody className={cn("divide-y divide-border", className)} {...props} />
  ),
  tr: ({ className, ...props }) => (
    <tr
      className={cn("border-b border-border last:border-b-0", className)}
      {...props}
    />
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn(
        "whitespace-nowrap px-4 py-2.5 font-semibold text-foreground",
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }) => (
    <td
      className={cn("px-4 py-2.5 text-foreground/90", className)}
      {...props}
    />
  ),
  figure: ({ className, ...props }) => (
    <figure
      className={cn("my-6 [&>pre]:my-0", className)}
      {...props}
    />
  ),
  figcaption: ({ className, ...props }) => (
    <figcaption
      className={cn(
        "rounded-t-lg border border-b-0 border-border bg-muted px-4 py-2 font-mono text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }) => (
    <pre
      tabIndex={0}
      className={cn(
        "my-6 max-w-full min-w-0 overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }) => {
    const isCodeBlock =
      "data-language" in props ||
      "data-theme" in props ||
      (className?.includes("language-") ?? false);

    return (
      <code
        className={cn(
          isCodeBlock
            ? "font-mono text-sm"
            : "rounded bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground [overflow-wrap:anywhere] [pre_&]:rounded-none [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-sm [pre_&]:[overflow-wrap:normal]",
          className
        )}
        {...props}
      />
    );
  },
  input: ({ className, type, ...props }) => {
    if (type === "checkbox") {
      return (
        <input
          type="checkbox"
          className={cn("mr-2 align-middle accent-[#f66a00]", className)}
          {...props}
        />
      );
    }
    return <input type={type} className={className} {...props} />;
  },
  img: ({ className, alt = "", src, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={cn(
        "my-6 h-auto max-w-full rounded-lg border border-border",
        className
      )}
      src={typeof src === "string" ? withBasePath(src) : src}
      loading="lazy"
      alt={alt}
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
