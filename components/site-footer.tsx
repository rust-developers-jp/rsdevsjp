import Link from "next/link"
import { getExternalLinkProps } from "@/lib/utils"
import { CtaSection } from "./cta-section"

const footerLinks = {
  Navigation: [
    { label: "About", href: "/#about" },
    { label: "Activity", href: "/#activity" },
    { label: "Blog", href: "/blog" },
    { label: "Members", href: "/members" },
    {
      label: "Contact",
      href: "mailto:contact@mail.rust-lang.jp",
    },
  ],
  Projects: [
    { label: "Community", href: "/join" },
    { label: "connpass", href: "https://rustjp.connpass.com/" },
  ],
  Social: [
    { label: "Github", href: "https://github.com/Rust-Developers-JP" },
    { label: "Discord", href: "/join" },
    { label: "X", href: "https://x.com/rust_devs_jp" },
    { label: "YouTube", href: "https://www.youtube.com/@rust_developers_jp" },
  ],
  More: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/tos" },
  ],
}

export function Footer() {
  return (
    <footer
      className="mx-auto flex w-full max-w-7xl flex-col gap-10 mt-4 rounded-lg page-px pb-[max(3.5rem,env(safe-area-inset-bottom))]"
      role="contentinfo"
    >
      <CtaSection />

      <div className="mb-8 grid grid-cols-2 gap-6 sm:mb-14 sm:gap-10 sm:px-4 lg:grid-cols-4">
        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category} className="min-w-0">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground wrap-break-word lg:mb-4">
              {category}
            </h3>
            <ul className="flex flex-col gap-0 pointer-coarse:gap-0 lg:gap-1">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-foreground transition-colors wrap-break-word hover:text-primary lg:min-h-8 pointer-coarse:min-h-11"
                    {...getExternalLinkProps(link.href)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center gap-1 pt-6 sm:pt-8">
        <p className="mx-auto text-center text-xs leading-relaxed text-muted-foreground wrap-break-word">
          © 2026 Rust Developers JP. All Rights Reserved.
        </p>
        <p className="mx-auto text-center text-[11px] leading-relaxed text-muted-foreground/80 wrap-break-word">
          本サイトのコンテンツはCC BY 4.0ライセンスの下で提供されています。<br />
          「Rust Developers JP」はRust Teamとは無関係の非公式コミュニティです。
        </p>
      </div>
    </footer>
  )
}
