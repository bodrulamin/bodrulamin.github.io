import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { caseStudies } from "@/content/projects";
import { getNotes } from "@/lib/notes";

// Static export needs metadata routes pinned static.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const notes = getNotes().filter((n) => !n.draft);
  const pages = ["/", "/work/", "/experience/", "/about/", "/resume/", "/contact/", ...(notes.length ? ["/notes/"] : [])];

  return [
    ...pages.map((p) => ({ url: `${profile.url}${p}`, lastModified: now, priority: p === "/" ? 1 : 0.8 })),
    ...caseStudies.map((cs) => ({ url: `${profile.url}/work/${cs.slug}/`, lastModified: now, priority: 0.9 })),
    ...notes.map((n) => ({ url: `${profile.url}/notes/${n.slug}/`, lastModified: new Date(n.date), priority: 0.6 })),
  ];
}
