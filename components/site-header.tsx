"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { getExternalLinkProps, withBasePath } from "@/lib/utils"

const navLinks = [
    { label: "About", href: "/#about" },
    { label: "Activity", href: "/#activity" },
    { label: "Blog", href: "/blog" },
    { label: "Members", href: "/members" },
    {
        label: "Contact",
        href: "mailto:contact@rust-lang.jp",
    },
]

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const toggleButtonRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (!isMenuOpen) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false)
                toggleButtonRef.current?.focus()
            }
        }

        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [isMenuOpen])

    return (
        <header className="pt-[env(safe-area-inset-top)]">
            <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-4 page-px">
                <div className="flex min-w-0 items-center gap-6">
                    <Link
                        href={"/"}
                        className="inline-flex min-h-11 min-w-11 shrink-0 items-center gap-3"
                    >
                        <Image
                            src={withBasePath("/assets/logo.webp")}
                            alt="Rust Developers JP Logo"
                            width={463}
                            height={307}
                            className="h-auto w-12 sm:w-13"
                        />
                    </Link>

                    <nav
                        className="hidden items-center gap-6 md:flex"
                        aria-label="Main navigation"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="inline-flex min-h-11 items-center text-sm font-medium text-neutral-600 transition-colors hover:text-foreground"
                                {...getExternalLinkProps(link.href)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <Link
                    href="/join"
                    className="hidden shrink-0 items-center rounded-full bg-neutral-900 px-4.5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 md:inline-flex"
                >
                    参加する
                </Link>

                <button
                    ref={toggleButtonRef}
                    type="button"
                    className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-md border border-border p-2 text-foreground transition-colors hover:bg-muted md:hidden"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                    onClick={() => setIsMenuOpen((current) => !current)}
                >
                    <span className="sr-only">Menu</span>
                    <div className="flex h-4 w-4 flex-col justify-between">
                        <span
                            className={`block h-0.5 w-4 rounded-full bg-current transition-transform ${isMenuOpen ? "translate-y-1.75 rotate-45" : ""}`}
                        />
                        <span
                            className={`block h-0.5 w-4 rounded-full bg-current transition-opacity ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
                        />
                        <span
                            className={`block h-0.5 w-4 rounded-full bg-current transition-transform ${isMenuOpen ? "-translate-y-1.75 -rotate-45" : ""}`}
                        />
                    </div>
                </button>
            </div>

            <div
                id="mobile-navigation"
                inert={!isMenuOpen}
                aria-hidden={!isMenuOpen}
                className={`grid transition-all duration-200 ease-out md:hidden ${isMenuOpen ? "visible grid-rows-[1fr] border-y border-border/60 opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
            >
                <div className="overflow-hidden">
                    <nav
                        className="mx-auto flex max-w-5xl flex-col gap-1 page-px py-4"
                        aria-label="Mobile navigation"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="flex min-h-11 items-center rounded-md px-2 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                                onClick={() => setIsMenuOpen(false)}
                                {...getExternalLinkProps(link.href)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/join"
                            className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-neutral-900 px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            参加する
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}
