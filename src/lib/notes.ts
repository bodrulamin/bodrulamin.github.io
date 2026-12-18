import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

/**
 * Engineering notes are Markdown files in src/content/notes/.
 *
 * Front matter:
 *   title:   string
 *   summary: one or two sentences for lists and previews
 *   date:    YYYY-MM-DD
 *   tags:    [list]
 *   draft:   true to keep it off the live site (shown in `npm run dev`)
 *
 * The file name (without .md) is the URL: notes/<file-name>/
 */

const NOTES_DIR = path.join(process.cwd(), "src/content/notes");
const includeDrafts = process.env.NODE_ENV === "development";

export type NoteMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
};

function readAll(): { meta: NoteMeta; body: string }[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const words = content.split(/\s+/).filter(Boolean).length;
      return {
        meta: {
          slug: file.replace(/\.md$/, ""),
          title: String(data.title ?? file),
          summary: String(data.summary ?? ""),
          // YAML turns 2026-12-18 into a Date; keep it as YYYY-MM-DD.
          date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
          tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
          draft: Boolean(data.draft),
          readingMinutes: Math.max(1, Math.round(words / 220)),
        },
        body: content,
      };
    })
    .filter((n) => includeDrafts || !n.meta.draft)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

export function getNotes(): NoteMeta[] {
  return readAll().map((n) => n.meta);
}

export async function getNote(slug: string) {
  const note = readAll().find((n) => n.meta.slug === slug);
  if (!note) return null;
  const html = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypePrettyCode, { theme: "github-dark-dimmed", keepBackground: false })
    .use(rehypeStringify)
    .process(note.body);
  return { meta: note.meta, html: String(html) };
}

export function formatDate(iso: string) {
  if (!iso) return "";
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
