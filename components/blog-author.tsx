import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BlogAuthorProps = {
  name: string;
  avatarUrl?: string;
  fallbackIcon: ReactNode;
  className?: string;
};

export function BlogAuthor({
  name,
  avatarUrl,
  fallbackIcon,
  className,
}: BlogAuthorProps) {
  return (
    <span
      className={cn(
        "inline-flex min-w-0 items-center gap-2 text-sm text-muted-foreground",
        className
      )}
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={name}
          width={20}
          height={20}
          loading="lazy"
          className="h-5 w-5 shrink-0 rounded-full border border-border object-cover"
        />
      ) : (
        fallbackIcon
      )}
      <span className="min-w-0 wrap-break-word">{name}</span>
    </span>
  );
}
