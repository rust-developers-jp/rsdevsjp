export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="flex-1">
            <div className="mx-auto max-w-5xl page-px py-12 pb-24 sm:py-16 md:pt-24 md:pb-32">
                <div className="mx-auto min-w-0 max-w-3xl">{children}</div>
            </div>
        </main>
    );
}