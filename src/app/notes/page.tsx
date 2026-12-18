import type { Metadata } from "next";
import Link from "next/link";
import { getNotes, formatDate } from "@/lib/notes";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Engineering notes",
  description: "Notes on backend engineering, Java and Spring Boot, databases and SaaS architecture, from real projects.",
  alternates: { canonical: "/notes/" },
};

export default function NotesPage() {
  const notes = getNotes();
  return (
    <div className="shell">
      <PageHeader
        title="Engineering notes"
        lede="Backend engineering, databases and SaaS architecture, written from projects I've worked on."
      />
      {notes.length === 0 ? (
        <p className="mt-10 text-lg">The first notes are being written. In the meantime, the case studies cover the same ground.</p>
      ) : (
        <ul className="mt-4">
          {notes.map((n) => (
            <li key={n.slug} className="border-b border-line py-8">
              <Link href={`/notes/${n.slug}/`} className="group grid gap-2 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
                <span className="text-[0.95rem] text-muted">
                  {formatDate(n.date)}
                  <span className="block">{n.readingMinutes} min read</span>
                </span>
                <span>
                  <span className="font-serif text-2xl leading-snug text-ink group-hover:text-accent">
                    {n.title}
                    {n.draft && <span className="ml-2 align-middle font-sans text-xs text-muted">(draft, not published)</span>}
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
