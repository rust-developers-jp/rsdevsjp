import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1">
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] [@supports(min-height:100svh)]:min-h-[calc(100svh-8rem)] max-w-5xl items-center page-px py-12 sm:py-16 md:py-24">
        <div className="min-w-0 max-w-2xl">
          <p className="mb-4 font-mono text-sm font-semibold uppercase tracking-widest text-primary">
            ERROR
          </p>
          <h1 className="mb-6 text-[clamp(4rem,2.5rem+7vw,8rem)] font-bold leading-none tracking-tight text-balance font-heading">
            404
          </h1>
          <p className="mb-8 text-base leading-relaxed text-muted-foreground wrap-break-word sm:text-lg">
            URLが変更されたか、ページが削除された可能性があります。<br />トップページから目的の情報をお探しください :-(
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              トップへ戻る
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
