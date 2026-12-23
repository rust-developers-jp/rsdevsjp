const useCases = [
    {
        emoji: "🎈",
        title: "Rustを学び、交流できるイベント",
        description:
            "Rustに関する様々なイベントを開催しています。技術や経験を共有し、Rustについての知見を深めることができる場を提供しています。",
    },
    {
        emoji: "😉",
        title: "コミュニティサポート",
        description:
            "Rustに関する質問について、Discord内でできる限りの回答を行っています。どんな質問でも歓迎します。",
    },
]

export function ActivitySection() {
    return (
        <section id="activity" aria-labelledby="activity-heading">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center page-px py-[clamp(3.5rem,8vw,7.5rem)] text-center">
                <div className="mb-10 min-w-0 sm:mb-16">
                    <h2
                        id="activity-heading"
                        className="text-[clamp(1.5rem,1.1rem+1.8vw,2.25rem)] leading-snug font-bold text-balance text-foreground wrap-break-word font-sans"
                    >
                        私たちは様々な活動を通じてRustの普及とコミュニティの活性化に努めています
                    </h2>
                </div>
                <div className="@container flex w-full items-center justify-center rounded-lg bg-muted/65 px-4 py-[clamp(2.5rem,7vw,7.5rem)] sm:px-6">
                    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:gap-6 @xl:grid-cols-2">
                        {useCases.map((useCase) => (
                            <div
                                key={useCase.title}
                                className="group block min-w-0 rounded-md bg-background p-6 text-center wrap-break-word sm:p-7.5"
                            >
                                <p className="mb-6 text-5xl" aria-hidden="true">
                                    {useCase.emoji}
                                </p>
                                <h3 className="mb-3 font-sans text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                                    {useCase.title}
                                </h3>
                                <p className="text-base leading-relaxed text-muted-foreground">
                                    {useCase.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
