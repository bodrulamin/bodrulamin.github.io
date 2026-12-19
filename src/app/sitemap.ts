import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { caseStudies } from "@/content/projects";
import { lastModified } from "@/lib/lastModified";
import { getNotes } from "@/lib/notes";

// Static export needs metadata routes pinned static.
export const dynamic = "force-static";

/** Each page and the files that hold its content, which date it. */
const pages: { path: string; priority: number; files: string[] }[] = [
  {
    path: "/",
    priority: 1,
    files: ["src/app/page.tsx", "src/content/profile.ts", "src/content/projects.ts", "src/content/experience.ts", "src/content/expertise.ts"],
  },
  { path: "/work/", priority: 0.8, files: ["src/app/work/page.tsx", "src/content/projects.ts"] },
  { path: "/experience/", priority: 0.8, files: ["src/app/experience/page.tsx", "src/content/experience.ts", "src/content/expertise.ts"] },
  { path: "/about/", priority: 0.8, files: ["src/app/about/page.tsx"] },
  { path: "/resume/", priority: 0.8, files: ["src/app/resume/page.tsx", "src/content/resume.ts"] },
  { path: "/contact/", priority: 0.8, files: ["src/app/contact/page.tsx"] },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const notes = getNotes().filter((n) => !n.draft);
  const entry = (path: string, priority: number, date?: Date) => ({ url: `${profile.url}${path}`, lastModified: date, priority });

  return [
    ...pages.map((p) => entry(p.path, p.priority, lastModified(...p.files))),
    ...(notes.length ? [entry("/notes/", 0.8, lastModified("src/content/notes"))] : []),
    ...caseStudies.map((cs) =>
      entry(`/work/${cs.slug}/`, 0.9, lastModified("src/content/projects.ts", "src/components/diagrams/CaseStudyDiagrams.tsx")),
    ),
    ...notes.map((n) => entry(`/notes/${n.slug}/`, 0.6, new Date(n.date))),
  ];
}
