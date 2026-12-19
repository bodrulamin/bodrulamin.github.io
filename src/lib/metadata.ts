import type { Metadata } from "next";
import { profile } from "@/content/profile";

type PageMeta = {
  title: string;
  /** Aim for 155 characters or fewer: search results cut longer ones. */
  description: string;
  /** With a trailing slash, as the site serves it: "/work/". */
  path: string;
  /** Set for articles: the date published. */
  publishedTime?: string;
};

/**
 * Search and share metadata for one page. Next.js replaces the layout's
 * openGraph object instead of merging it, so each page needs the full set
 * here; otherwise its share preview falls back to the home page's.
 */
export function pageMetadata({ title, description, path, publishedTime }: PageMeta): Metadata {
  const shared = {
    title: `${title} · ${profile.name}`,
    description,
    url: path,
    siteName: profile.name,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: profile.name }],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime ? { ...shared, type: "article", publishedTime } : { ...shared, type: "website" },
  };
}
