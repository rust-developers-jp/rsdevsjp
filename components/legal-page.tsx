import type { ReactNode } from "react";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  updatedAt: string;
  children: ReactNode;
};

type LegalSectionProps = {
  title: string;
  children: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  description,
  updatedAt,
  children,
}: LegalPageProps) {
  return (
    <main className="flex-1">
      <section>
        <div className="mx-auto max-w-5xl page-px py-12 sm:py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 sm:mb-12">
              <p className="mb-3 font-mono text-sm text-muted-foreground">
                {eyebrow}
              </p>
              <h1 className="mb-5 text-[clamp(1.75rem,1.25rem+2.5vw,3rem)] leading-tight font-bold tracking-tight wrap-break-word">
                {title}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground wrap-break-word md:text-lg">
                {description}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                最終更新日: {updatedAt}
              </p>
            </div>

            <div className="space-y-8">{children}</div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold tracking-tight wrap-break-word md:text-2xl">
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-7 text-muted-foreground whitespace-pre-line wrap-break-word md:text-base">
        {children}
      </div>
    </section>
  );
}
