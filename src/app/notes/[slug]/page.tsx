import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getNote, getNotes, formatDate } from "@/lib/notes";
import { profile } from "@/content/profile";

export function generateStaticParams() {
  const notes = getNotes();
  // A static export needs at least one path; the placeholder 404s.
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) return {};
  return {
    title: note.meta.title,
    description: note.meta.summary,
    alternates: { canonical: `/notes/${slug}/` },
    openGraph: { type: "article", title: note.meta.title, description: note.meta.summary, publishedTime: note.meta.date },
    robots: note.meta.draft ? { index: false } : undefined,
  };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.meta.title,
    description: note.meta.summary,
    datePublished: note.meta.date,
    author: { "@type": "Person", name: profile.name, url: profile.url },
  };

  return (
    <article className="shell">
      <header className="mx-auto max-w-[40rem] pt-10 md:pt-14">
        <Link href="/notes/" className="inline-flex items-center gap-1.5 text-[0.95rem] text-muted hover:text-ink">
          <ArrowLeft size={15} aria-hidden="true" /> All notes
        </Link>
        <h1 className="mt-10 text-[clamp(2rem,1.5rem+2.2vw,3rem)] leading-[1.1] tracking-[-0.015em]">{note.meta.title}</h1>
        <p className="mt-5 text-lg">{note.meta.summary}</p>
        <p className="mt-6 border-b border-line pb-6 text-[0.95rem] text-muted">
          {formatDate(note.meta.date)}, {note.meta.readingMinutes} min read
          {note.meta.tags.length > 0 && <> &middot; {note.meta.tags.join(", ")}</>}
        </p>
      </header>
      <div className="prose mx-auto mt-10" dangerouslySetInnerHTML={{ __html: note.html }} />
      <footer className="mx-auto mt-16 max-w-[40rem] border-t border-ink pt-6 text-[0.95rem]">
        <p>
          Written by {profile.name}. Questions or corrections are welcome at{" "}
          <a className="link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          .
        </p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
