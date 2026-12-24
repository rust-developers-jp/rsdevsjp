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

export function withBasePath(src: string): string {
  if (!src.startsWith("/") || src.startsWith("//")) {
    return src
  }
  const basePath = process.env.NEXT_PUBLIC_URL_PREFIX || ""
  if (!basePath || src === basePath || src.startsWith(`${basePath}/`)) {
    return src
  }
  return `${basePath}${src}`
}
