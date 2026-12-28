"use client";

import { useRef, useState } from "react";
import { User, ArrowUpRight } from "lucide-react";
import { XIcon } from "@/components/icon/x";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Member } from "@/lib/members";
import { isExternalUrl, withBasePath } from "@/lib/utils";

type PendingRedirect = {
  name: string;
  xUrl: string;
};

function getValidXUrl(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || !isExternalUrl(trimmed)) {
    return null;
  }
  return trimmed;
}

function formatXLabel(url: string): string {
  const match = url.match(/^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/([^/?#]+)/i);
  if (!match?.[1]) {
    return "X";
  }
  return `@${match[1]}`;
}

function MemberAvatar({ name, avatar }: { name: string; avatar?: string }) {
  if (!avatar) {
    return (
      <div
        className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground sm:h-32 sm:w-32"
        aria-hidden="true"
      >
        <User className="h-12 w-12 sm:h-14 sm:w-14" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(avatar)}
      alt={name}
      width={128}
      height={128}
      loading="lazy"
      className="h-28 w-28 shrink-0 rounded-full border border-border bg-muted object-cover sm:h-32 sm:w-32"
    />
  );
}

const cardBaseClassName =
  "flex h-full w-full min-w-0 flex-col items-center justify-start rounded-lg border border-border bg-card p-6 text-center sm:p-7";

function MemberCardContent({
  member,
  xUrl,
}: {
  member: Member;
  xUrl: string | null;
}) {
  return (
    <>
      <MemberAvatar name={member.name} avatar={member.avatar} />

      <div className="mt-5 w-full min-w-0">
        <h2 className="text-lg leading-snug font-bold tracking-tight text-foreground wrap-break-word sm:text-xl">
          {member.name}
        </h2>
        {member.role && (
          <p className="mt-1 text-xs font-medium text-muted-foreground wrap-break-word">
            {member.role}
          </p>
        )}
      </div>

      <p className="mt-3 w-full min-w-0 text-sm leading-relaxed text-muted-foreground whitespace-pre-line wrap-break-word">
        {member.description}
      </p>

      {xUrl && (
        <div className="mt-auto w-full pt-5">
          <div className="flex w-full items-center justify-center gap-1.5 border-t border-border/60 pt-4 text-xs font-medium text-muted-foreground">
            <XIcon size={14} className="shrink-0" aria-hidden="true" />
            <span className="min-w-0 truncate">{formatXLabel(xUrl)}</span>
          </div>
        </div>
      )}
    </>
  );
}

function MemberCard({
  member,
  onSelectX,
}: {
  member: Member;
  onSelectX: (member: Member, xUrl: string, trigger: HTMLButtonElement) => void;
}) {
  const xUrl = getValidXUrl(member.x);

  // MemberCard: equal-height vertical stack with large top avatar; stretched button keeps HTML5 semantics valid.
  return (
    <article
      className={
        xUrl
          ? `${cardBaseClassName} relative transition-colors hover:border-foreground/35 hover:bg-muted/30`
          : cardBaseClassName
      }
    >
      <MemberCardContent member={member} xUrl={xUrl} />
      {xUrl && (
        <button
          type="button"
          onClick={(event) => onSelectX(member, xUrl, event.currentTarget)}
          aria-label={`${member.name} の X プロフィールへ移動（確認ダイアログを開く）`}
          className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
      )}
    </article>
  );
}

type MemberGridProps = {
  members: Member[];
};

export function MemberGrid({ members }: MemberGridProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] =
    useState<PendingRedirect | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectX = (
    member: Member,
    xUrl: string,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setSelectedMember({ name: member.name, xUrl });
    setIsDialogOpen(true);
  };

  const handleConfirmRedirect = () => {
    if (!selectedMember) return;
    const { xUrl } = selectedMember;
    setIsDialogOpen(false);
    if (isExternalUrl(xUrl)) {
      window.open(xUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (members.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground sm:p-10">
        メンバー情報は準備中です。
      </div>
    );
  }

  // MemberGrid: auto-rows-fr gives every card across all rows the exact same height;
  // intrinsic auto-fill shifts 1 col -> 2 col -> 3 col inside max-w-5xl.
  return (
    <>
      <ul
        className="grid auto-rows-fr grid-cols-[repeat(auto-fill,minmax(min(17.5rem,100%),1fr))] gap-4 sm:gap-5 md:gap-6"
        aria-label="運営メンバー一覧"
      >
        {members.map((member) => (
          <li key={member.id} className="flex min-w-0">
            <MemberCard member={member} onSelectX={handleSelectX} />
          </li>
        ))}
      </ul>

      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent
          finalFocus={lastTriggerRef}
          className="w-[calc(100%-2rem)]"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-sans font-bold">
              外部サイトへ移動しますか？
            </AlertDialogTitle>
            <AlertDialogDescription>
              {selectedMember
                ? `${selectedMember.name} の X プロフィールを新しいタブで開きます。`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11">
              キャンセル
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmRedirect}
              className="min-h-11 sm:min-h-8 pointer-coarse:min-h-11"
            >
              OK <ArrowUpRight />
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
