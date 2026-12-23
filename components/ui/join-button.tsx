import Link from "next/link";
import { DiscordIcon } from "@/components/icon/discord";
import { cn } from "@/lib/utils";

type JoinButtonVariant = "primary" | "glass";

type JoinButtonProps = {
    variant?: JoinButtonVariant;
    className?: string;
};

const variantClasses: Record<JoinButtonVariant, { link: string; icon: string }> = {
    primary: {
        link: "bg-[#5662f6]",
        icon: "text-white",
    },
    glass: {
        link: "bg-white/25 text-shadow-lg",
        icon: "text-white drop-shadow-lg",
    },
};

export function JoinButton({ variant = "primary", className }: JoinButtonProps) {
    const styles = variantClasses[variant];

    return (
        <Link
            href="/join"
            className={cn(
                "inline-flex min-h-11 w-full items-center justify-center rounded px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto",
                styles.link,
                className
            )}
        >
            <DiscordIcon size={20} className={cn("mr-2 shrink-0", styles.icon)} />
            Discordに参加
        </Link>
    );
}