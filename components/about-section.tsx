import { Highlighter } from "@/components/ui/highlighter"

export function AboutSection() {
    return (
        <section
            className="overflow-x-clip bg-muted py-[clamp(3.5rem,7vw,7rem)]"
            id="about"
            aria-labelledby="about-heading"
        >
            <div className="mx-auto max-w-5xl page-px">
                <div className="flex min-w-0 max-w-3xl flex-col gap-4 text-base leading-relaxed text-foreground wrap-break-word sm:gap-5 sm:text-lg">
                    <h2 id="about-heading" className="sr-only">
                        About
                    </h2>
                    <p className="mb-4 text-xl font-semibold text-foreground sm:text-2xl">
                        <Highlighter action="underline" color="#f66a00">
                            <strong>Rust Developers JP</strong>
                        </Highlighter>
                        は、Rust言語の普及と振興を目的とした
                        <Highlighter action="underline" color="#f66a00">
                            <strong>非公式</strong>
                        </Highlighter>
                        の日本コミュニティです。
                    </p>
                    <p>
                        私たちは、より多くの方にRustの魅力と可能性を知っていただくこと、そして日本国内におけるRustエコシステムの発展に寄与することを目指して活動しております。
                    </p>
                    <p>
                        定期的に勉強会を開催し、知識共有や技術交流の場を提供しております。
                        <br />
                        初心者の方から実務で活用されている方まで、幅広い層が参加できる開かれたコミュニティを目指し、安心して学び、発信し、交流できる環境づくりに努めております。
                    </p>
                </div>
            </div>
        </section>
    )
}
