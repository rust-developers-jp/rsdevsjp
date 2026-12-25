import type { Metadata } from "next";
import { MemberGrid } from "@/components/member-grid";
import { members } from "@/lib/members";

export const metadata: Metadata = {
    title: "運営メンバー",
    description:
        "Rust Developers JP の運営メンバーをご紹介します。",
};

export default function MembersPage() {
    return (
        <main className="flex-1">
            <section>
                <div className="mx-auto max-w-5xl page-px py-12 sm:py-16 md:py-24">
                    <div className="mb-14 max-w-3xl sm:mb-18">
                        <h1 className="mb-5 text-[clamp(1.75rem,1.25rem+2.5vw,3rem)] leading-tight font-bold tracking-tight wrap-break-word">私たちのチーム</h1>
                        <p className="text-base leading-relaxed text-muted-foreground wrap-break-word md:text-lg">
                            Rust Developers JP の運営メンバーは、Discord サーバーの管理やイベントの企画・運営などを行っています。
                            それぞれのメンバーが持つ専門知識や経験を活かし、コミュニティの成長と発展に貢献しています。
                        </p>
                    </div>

                    <MemberGrid members={members} />
                </div>
            </section>
        </main>
    );
}
