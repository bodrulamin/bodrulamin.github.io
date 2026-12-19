import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { caseStudies, caseStudyBySlug } from "@/content/projects";
import { Shot } from "@/components/ui";
import { CaseStudyDiagram, hasDiagram } from "@/components/diagrams/CaseStudyDiagrams";
import { CaseStudyNav } from "@/components/CaseStudyNav";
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
    openGraph: {
      title: `${cs.name}: case study`,
      description: cs.summary,
      url: `/work/${cs.slug}/`,
      // Setting openGraph here replaces the site default, so the share image is repeated.
      images: ["/og.png"],
    },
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

function Section({
  index,
  id,
  title,
  children,
  collapsible = false,
}: {
  index: number;
  id: string;
  title: string;
  children: React.ReactNode;
  collapsible?: boolean;
}) {
  const heading = (
    <h2 id={id} className="flex scroll-mt-28 items-baseline gap-4 text-[1.45rem] leading-tight">
      <span className="w-7 shrink-0 font-sans text-base tabular-nums text-muted">{index}</span>
      {title}
    </h2>
  );
  if (!collapsible) {
    return (
      <section aria-labelledby={id} className="border-t border-line pt-5">
        {heading}
        <div className="mt-4 md:pl-11">{children}</div>
      </section>
    );
  }
  // Deep-dive detail: closed by default so the page stays short, one click to open.
  return (
    <section aria-labelledby={id} className="border-t border-line pt-5">
      <details className="group/d">
        <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 [&::-webkit-details-marker]:hidden">
          {heading}
          <span className="inline-flex shrink-0 items-center gap-1 text-[0.92rem] text-muted group-hover/d:text-ink">
            <span className="group-open/d:hidden">Show</span>
            <span className="hidden group-open/d:inline">Hide</span>
            <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open/d:rotate-180" />
          </span>
        </summary>
        <div className="mt-4 md:pl-11">{children}</div>
      </details>
    </section>
  );
}

/** First sentence of a paragraph, for the at-a-glance box. */
function firstSentence(text: string) {
  const m = text.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : text;
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudyBySlug(slug);
  if (!cs) notFound();

  const index = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const isPhone = cs.cover.frame === "phone";
  const glanceResult = cs.outcomes.find((o): o is string => known(o));

  return (
    <article className="shell">
      <header className="pt-8 md:pt-10">
        <Link href="/work/" className="inline-flex items-center gap-1.5 text-[0.95rem] text-muted hover:text-ink">
          <ArrowLeft size={15} aria-hidden="true" /> All work
        </Link>
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-muted">
          {cs.kind}
          {cs.stage && (
            <span className="rounded-[3px] border border-todo-line bg-todo px-2 py-px text-[0.85rem] font-medium text-ink">{cs.stage}</span>
          )}
        </p>
        <h1 className="mt-1 text-hero">{cs.name}</h1>
        <p className="mt-4 max-w-2xl text-[1.0625rem] text-body md:text-lg">{cs.summary}</p>

        {/* At a glance: the whole story for a reader with thirty seconds. */}
        <div className="mt-8 grid gap-6 rounded-[4px] border border-line bg-raised p-5 md:p-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10">
          <dl className="space-y-3 text-[0.98rem]">
            <div>
              <dt className="text-sm font-semibold text-ink">Problem</dt>
              <dd className="mt-0.5">{firstSentence(cs.problem)}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-ink">What was built</dt>
              <dd className="mt-0.5">{firstSentence(cs.solution)}</dd>
            </div>
            {glanceResult && (
              <div>
                <dt className="text-sm font-semibold text-ink">Result</dt>
                <dd className="mt-0.5">{glanceResult}</dd>
              </div>
            )}
          </dl>
          <dl className="space-y-3 border-line text-[0.95rem] lg:border-l lg:pl-10">
            {(known(cs.role) || showTodos) && (
              <div>
                <dt className="text-muted">My role</dt>
                <dd className="mt-0.5 text-ink">
                  <Known value={cs.role} render={(v) => v} />
                </dd>
              </div>
            )}
            {(known(cs.period) || showTodos) && (
              <div>
                <dt className="text-muted">Period</dt>
                <dd className="mt-0.5 text-ink">
                  <Known value={cs.period} render={(v) => v} />
                </dd>
              </div>
            )}
            <div>
              <dt className="text-muted">Stack</dt>
              <dd className="mt-0.5 text-ink">{cs.stack.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-muted">Links</dt>
              <dd className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1">
                {cs.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link inline-flex items-center gap-1">
                    {l.label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
                <span className="text-muted">Source code is private.</span>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mt-8">
        {isPhone ? (
          <div className="mx-auto grid max-w-xl grid-cols-3 gap-3 md:gap-6">
            {[cs.cover, ...cs.screens.slice(0, 2)].map((s, i) => (
              <Shot key={s.src} screen={s} priority={i === 0} className={i === 1 ? "mt-8" : ""} />
            ))}
          </div>
        ) : (
          <Shot screen={cs.cover} priority className="mx-auto max-w-4xl" />
        )}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
        <CaseStudyNav sections={SECTIONS} />

        <div className="min-w-0 space-y-10">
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
            {hasDiagram(cs.slug) ? (
              <CaseStudyDiagram slug={cs.slug} />
            ) : (
              <figure>
                <pre className="overflow-x-auto rounded-[4px] border border-line bg-sunken p-5 font-mono text-[0.8rem] leading-[1.55] text-ink md:text-[0.85rem]">
                  {cs.architecture.diagram}
                </pre>
                <figcaption className="sr-only">Architecture of {cs.name}</figcaption>
              </figure>
            )}
            <h3 className="mt-8 font-sans text-base font-semibold text-ink">Notes</h3>
            <ul className="mt-2 max-w-2xl list-disc space-y-2 pl-5">
              {cs.architecture.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Section>

          <Section index={5} id="challenges" collapsible title="Engineering challenges">
            <div className="grid gap-8 md:grid-cols-2">
              {cs.challenges.map((c) => (
                <div key={c.title}>
                  <h3 className="font-sans text-lg font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section index={6} id="decisions" collapsible title="Decisions and trade-offs">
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
            <p className="mb-4 text-[0.95rem] text-muted">Captured from demo data. No customer information is shown. Scroll sideways for more.</p>
            <div
              tabIndex={0}
              aria-label={`${cs.name} screenshots`}
              className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 md:gap-6"
            >
              {(isPhone ? [cs.cover, ...cs.screens] : cs.screens).map((s) => (
                <Shot
                  key={s.src}
                  screen={s}
                  className={`shrink-0 snap-start ${isPhone ? "w-[44%] sm:w-[30%] md:w-[24%]" : "w-[88%] md:w-[62%]"}`}
                />
              ))}
            </div>
          </Section>
        </div>
      </div>

      <nav aria-label="Next case study" className="no-print mt-16 border-t border-ink pt-6">
        <Link href={`/work/${next.slug}/`} className="group block">
          <span className="text-[0.95rem] text-muted">Next case study</span>
          <span className="mt-1 block font-serif text-2xl text-ink group-hover:text-accent md:text-3xl">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
