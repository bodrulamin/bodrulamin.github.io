import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, caseStudyBySlug } from "@/content/projects";
import { Shot } from "@/components/ui";
import { Known } from "@/components/Todo";
import { known, showTodos } from "@/lib/todo";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudyBySlug(slug);
  if (!cs) return {};
  return {
    title: `${cs.name}: case study`,
    description: cs.summary,
    alternates: { canonical: `/work/${cs.slug}/` },
    openGraph: { title: `${cs.name}: case study`, description: cs.summary, url: `/work/${cs.slug}/` },
  };
}

/** Design-doc sections. The order is the reading order, so numbering is real. */
const SECTIONS = [
  { id: "overview", title: "Overview" },
  { id: "problem", title: "Problem" },
  { id: "solution", title: "Solution" },
  { id: "architecture", title: "Architecture" },
  { id: "challenges", title: "Engineering challenges" },
  { id: "decisions", title: "Decisions and trade-offs" },
  { id: "outcomes", title: "Outcomes" },
  { id: "screens", title: "Screens" },
] as const;

function Section({ index, id, title, children }: { index: number; id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24 border-t border-line pt-6">
      <h2 id={id} className="flex items-baseline gap-4 text-[1.6rem] leading-tight">
        <span className="w-7 shrink-0 font-sans text-base tabular-nums text-muted">{index}</span>
        {title}
      </h2>
      <div className="mt-5 md:pl-11">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudyBySlug(slug);
  if (!cs) notFound();

  const index = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const isPhone = cs.cover.frame === "phone";

  return (
    <article className="shell">
      <header className="pt-10 md:pt-14">
        <Link href="/work/" className="inline-flex items-center gap-1.5 text-[0.95rem] text-muted hover:text-ink">
          <ArrowLeft size={15} aria-hidden="true" /> All work
        </Link>
        <p className="mt-10 text-[0.95rem] text-muted">{cs.kind}</p>
        <h1 className="mt-2 text-display">{cs.name}</h1>
        <p className="mt-6 max-w-2xl text-lg text-body md:text-xl">{cs.summary}</p>

        <dl className="mt-10 grid gap-x-10 gap-y-5 border-y border-line py-6 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-4">
{(known(cs.role) || showTodos) && (
          <div>
            <dt className="text-muted">Role</dt>
            <dd className="mt-1 text-ink">
              <Known value={cs.role} render={(v) => v} />
            </dd>
          </div>
          )}
{(known(cs.period) || showTodos) && (
          <div>
            <dt className="text-muted">Period</dt>
            <dd className="mt-1 text-ink">
              <Known value={cs.period} render={(v) => v} />
            </dd>
          </div>
          )}
          <div>
            <dt className="text-muted">Stack</dt>
            <dd className="mt-1 text-ink">{cs.stack.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-muted">Links</dt>
            <dd className="mt-1 space-y-1">
              {cs.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link flex items-center gap-1">
                  {l.label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
              <p className="text-muted">Source code is private.</p>
            </dd>
          </div>
        </dl>
      </header>

      <div className="mt-10">
        {isPhone ? (
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-4 md:gap-8">
            {[cs.cover, ...cs.screens.slice(0, 2)].map((s, i) => (
              <Shot key={s.src} screen={s} priority={i === 0} className={i === 1 ? "mt-8" : ""} />
            ))}
          </div>
        ) : (
          <Shot screen={cs.cover} priority />
        )}
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Sections" className="no-print hidden lg:block">
          <ol className="sticky top-24 space-y-2 text-[0.92rem]">
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-3 text-muted hover:text-ink">
                  <span className="w-4 tabular-nums">{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-16">
          <Section index={1} id="overview" title="Overview">
            <p className="prose">{cs.overview}</p>
          </Section>

          <Section index={2} id="problem" title="Problem">
            <p className="prose">{cs.problem}</p>
          </Section>

          <Section index={3} id="solution" title="Solution">
            <p className="prose">{cs.solution}</p>
          </Section>

          <Section index={4} id="architecture" title="Architecture">
            <figure>
              <pre className="overflow-x-auto rounded-[4px] border border-line bg-sunken p-5 font-mono text-[0.8rem] leading-[1.55] text-ink md:text-[0.85rem]">
                {cs.architecture.diagram}
              </pre>
              <figcaption className="sr-only">Architecture of {cs.name}</figcaption>
            </figure>
            <ul className="mt-6 max-w-2xl list-disc space-y-2 pl-5">
              {cs.architecture.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Section>

          <Section index={5} id="challenges" title="Engineering challenges">
            <div className="grid gap-8 md:grid-cols-2">
              {cs.challenges.map((c) => (
                <div key={c.title}>
                  <h3 className="font-sans text-lg font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section index={6} id="decisions" title="Decisions and trade-offs">
            <div className="divide-y divide-line border-y border-line">
              {cs.decisions.map((d) => (
                <div key={d.decision} className="py-6">
                  <h3 className="text-xl">{d.decision}</h3>
                  <dl className="mt-3 grid gap-4 md:grid-cols-2 md:gap-10">
                    <div>
                      <dt className="text-sm font-semibold text-ink">Why</dt>
                      <dd className="mt-1 leading-relaxed">{d.why}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-ink">Trade-off</dt>
                      <dd className="mt-1 leading-relaxed">{d.tradeoff}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </Section>

          <Section index={7} id="outcomes" title="Outcomes">
            <ul className="max-w-2xl space-y-3">
              {cs.outcomes.map((o, i) => (
                <li key={i} className="flex gap-3">
                  <Known
                    value={o}
                    render={(v) => (
                      <>
                        <span aria-hidden="true" className="mt-[0.65em] h-px w-4 shrink-0 bg-ink" />
                        <span>{v}</span>
                      </>
                    )}
                  />
                </li>
              ))}
            </ul>
          </Section>

          <Section index={8} id="screens" title="Screens">
            <p className="mb-6 text-[0.95rem] text-muted">Captured from demo data. No customer information is shown.</p>
            <div className={isPhone ? "grid grid-cols-2 gap-6 sm:grid-cols-3" : "grid gap-8 md:grid-cols-2"}>
              {(isPhone ? [cs.cover, ...cs.screens] : cs.screens).map((s) => (
                <Shot key={s.src} screen={s} />
              ))}
            </div>
          </Section>
        </div>
      </div>

      <nav aria-label="Next case study" className="no-print mt-24 border-t border-ink pt-6">
        <Link href={`/work/${next.slug}/`} className="group block">
          <span className="text-[0.95rem] text-muted">Next case study</span>
          <span className="mt-1 block font-serif text-3xl text-ink group-hover:text-accent md:text-4xl">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
