import type { Metadata } from "next"
import { BRAND } from "./locations"

type PageSeo = {
  title?: string
  description?: string
  /** Route path starting with "/", e.g. "/menu". Use "/" for the homepage. */
  path: string
}

/**
 * Per-page metadata with a correct canonical URL and og:url.
 *
 * Next.js replaces (not merges) the root layout's `openGraph` object when a
 * page defines its own, so the shared fields are re-declared here. og:title,
 * og:description and the file-based og:image fall back automatically.
 */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    ...(title !== undefined && { title }),
    ...(description !== undefined && { description }),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: BRAND.name,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Organika Kitchen - Plant-Based & Organic Restaurant in Southport, CT",
        },
      ],
    },
  }
}
