import type { Metadata } from "next";
import Link from "next/link";
import { getNotes, formatDate } from "@/lib/notes";
import { PageHeader } from "@/components/ui";
import { showTodos } from "@/lib/todo";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const published = getNotes().some((n) => !n.draft);
  return {
    ...pageMetadata({
      title: "Engineering notes",
      description: "Notes on backend engineering, Java and Spring Boot, databases and SaaS architecture, from real projects.",
      path: "/notes/",
    }),
    // Until a note is published the page has nothing to offer a search engine.
    ...(published ? {} : { robots: { index: false, follow: true } }),
  };
}

/**
 * Topics Bodrul may write about. Shown only in `npm run dev`, as a writing
 * list; never on the live site, so nothing claims an article that does not exist.
 */
const planned = [
  "Understanding Spring transaction management",
  "Designing multi-tenant SaaS applications",
  "Database per tenant or a shared database",
  "Java concurrency in production applications",
  "Optimising SQL queries in enterprise systems",
  "Designing reliable backend APIs",
];

export default function NotesPage() {
  const notes = getNotes();
  return (
    <div className="shell">
      <PageHeader
        title="Engineering notes"
        lede="Backend engineering, databases and SaaS architecture, written from projects I've worked on."
      />
      {showTodos && (
        <aside className="mt-8 rounded-[4px] border border-todo-line bg-todo p-5 text-base text-ink">
          <p className="font-semibold">Writing list (development only, never published)</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {planned.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
      )}
      {notes.length === 0 ? (
        <p className="mt-10 text-lg">The first notes are being written. In the meantime, the case studies cover the same ground.</p>
      ) : (
        <ul className="mt-4">
          {notes.map((n) => (
            <li key={n.slug} className="border-b border-line py-8">
              <Link href={`/notes/${n.slug}/`} className="group grid gap-2 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
                <span className="text-base text-muted">
                  {formatDate(n.date)}
                  <span className="block">{n.readingMinutes} min read</span>
                </span>
                <span>
                  <span className="font-semibold text-2xl leading-snug text-ink group-hover:text-accent">
                    {n.title}
                    {n.draft && <span className="ml-2 align-middle font-sans text-sm text-muted">(draft, not published)</span>}
                  </span>
                  <span className="mt-2 block max-w-2xl">{n.summary}</span>
                  {n.tags.length > 0 && <span className="mt-3 block text-sm text-muted">{n.tags.join(", ")}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
