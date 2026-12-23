import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isExternalUrl(href: string): boolean {
  return /^https?:\/\//.test(href)
}

export function getExternalLinkProps(href: string) {
  return isExternalUrl(href)
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : {}
}
