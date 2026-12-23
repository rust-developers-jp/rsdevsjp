import { JoinButton } from "@/components/ui/join-button"

export function HeroSection() {
    return (
        <section
            className="relative overflow-x-clip pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(3rem,6vw,7rem)]"
            aria-labelledby="hero-heading"
        >
            <div className="relative mx-auto flex max-w-5xl items-center justify-between page-px">
                <div className="w-full min-w-0 max-w-xl">
                    <h1
                        id="hero-heading"
                        className="mb-6 text-[clamp(2.25rem,1.25rem+6vw,4.5rem)] leading-tight font-bold tracking-wide text-balance wrap-break-word font-heading"
                    >
                        Rust
                        <br />
                        Developers
                        <br />
                        JP
                    </h1>
                    <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty wrap-break-word sm:mb-10 sm:text-lg md:text-xl">
                        Rustを、日本語で、もっと身近に。
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <JoinButton />
                    </div>
                </div>
            </div>
        </section>
    )
}
