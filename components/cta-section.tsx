import { JoinButton } from "@/components/ui/join-button"
import { Grainient } from "./ui/grainient"

export function CtaSection() {
    return (
        <section aria-labelledby="cta-heading" className="relative w-full">
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-neutral-100 bg-gradient-to-br from-orange-300 via-orange-500 to-orange-300 px-4 py-[clamp(2.5rem,7vw,7rem)] sm:px-6">
                <div
                    className="pointer-events-none absolute inset-0"
                    aria-hidden="true"
                >
                    <Grainient
                        colors={["#ffffff", "#f97316", "#ffffff"]}
                        scale={1.5}
                        angle={55}
                        flow={0.8}
                        silk={0.35}
                        grainAmount={0.08}
                        lightMode
                    />
                </div>
                <div className="relative z-10 mb-8 flex min-w-0 flex-col gap-4 text-center wrap-break-word sm:mb-12">
                    <h2
                        id="cta-heading"
                        className="text-[clamp(1.5rem,1.1rem+1.8vw,2.25rem)] leading-snug font-bold text-balance text-white text-shadow-lg font-sans"
                    >
                        あなたも参加しませんか？
                    </h2>
                    <p className="text-base font-semibold text-white text-shadow-lg sm:text-lg">
                        Rust Developers JPに参加して、一緒に活動しましょう！
                    </p>
                </div>
                <div className="relative z-10 flex w-full flex-row items-center justify-center">
                    <JoinButton variant="glass" />
                </div>
            </div>
        </section>
    )
}
