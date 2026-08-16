import type { Metadata } from "next"

export const SITE_NAME = "Atlas Mitigation"

interface OpenGraphOptions {
  title: string
  description: string
  path: string
  image?: string
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
}

/**
 * Next.js does not deep-merge `openGraph`/`twitter` across the root layout
 * and a page's own metadata export — a page that sets either key replaces
 * the whole object, dropping siteName/locale/type/url. This restores those
 * shared fields so every page keeps consistent social/search previews.
 */
export function buildOpenGraph({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}: OpenGraphOptions): NonNullable<Metadata["openGraph"]> {
  const shared = {
    title,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: "en_US",
    ...(image ? { images: [{ url: image }] } : {}),
  }

  if (type === "article") {
    return {
      ...shared,
      type: "article",
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
    }
  }

  return { ...shared, type: "website" }
}

interface TwitterOptions {
  title: string
  description: string
  image?: string
  card?: "summary" | "summary_large_image"
}

export function buildTwitter({
  title,
  description,
  image,
  card = "summary_large_image",
}: TwitterOptions): NonNullable<Metadata["twitter"]> {
  return {
    card,
    title,
    description,
    ...(image ? { images: [image] } : {}),
  }
}
