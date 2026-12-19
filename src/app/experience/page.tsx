import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { certificates, education, experience, independentWork } from "@/content/experience";
import { caseStudies } from "@/content/projects";
import { yearsOfExperience } from "@/content/profile";
import { known } from "@/lib/todo";
import { expertise } from "@/content/expertise";
import { PageHeader, SectionTitle } from "@/components/ui";
import { Known } from "@/components/Todo";
import { period } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Experience in Java and core banking",
  description:
    "Software engineer at Millennium Information Solution since May 2022, working on core banking in Java and Spring Boot. Also education and certificates.",
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <div className="shell">
      <PageHeader
        title="Experience"
        lede={`${yearsOfExperience()}+ years building backend systems in Java: core banking at Millennium Information Solution, and independent projects built in my own time.`}
      />

      <ol className="mt-4">
        {experience.map((r) => (
          <li key={r.company} className="grid gap-4 border-b border-line py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
            <div className="text-base">
              <p className="tabular-nums text-ink">
                {period(r.start, r.end)}
              </p>
              <p className="mt-1 text-muted">
                <Known value={r.location} inline render={(s) => s} />
              </p>
            </div>
            <div>
              <h2 className="text-[1.75rem] leading-tight">{r.position}</h2>
              <p className="mt-1 text-lg text-ink">
                {r.companyUrl ? (
                  <a href={r.companyUrl} target="_blank" rel="noopener" className="link inline-flex items-center gap-1">
                    {r.company} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  r.company
                )}
              </p>
              {r.progression && (
                <ol aria-label="Titles held" className="mt-3 space-y-0.5 text-base">
                  {r.progression.map((t, i) => (
                    <li key={t.title} className="flex flex-wrap gap-x-2">
                      <span className={i === 0 ? "font-medium text-ink" : "text-body"}>{t.title}</span>
                      <span className="tabular-nums text-muted">{t.period}</span>
                      {i === 0 && r.progression!.length > 1 && <span className="text-muted">(promoted)</span>}
                    </li>
                  ))}
                </ol>
              )}
              <p className="mt-4 max-w-2xl">{r.summary}</p>

              <ul className="mt-5 max-w-2xl space-y-2">
                {r.responsibilities.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <Known
                      value={item}
                      render={(v) => (
                        <>
                          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-muted" />
                          <span>{v}</span>
                        </>
                      )}
                    />
                  </li>
                ))}
              </ul>

              {r.outcomes.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-sans text-base font-semibold text-ink">Outcomes</h3>
                  <ul className="mt-2 max-w-2xl space-y-2">
                    {r.outcomes.map((o, i) => (
                      <li key={i}>
                        <Known value={o} render={(v) => v} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-6 text-base text-muted">{r.stack.join(", ")}</p>
            </div>
          </li>
        ))}
        <li className="grid gap-4 border-b border-line py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
          <div className="text-base">
            <p className="text-ink">Outside work</p>
            <p className="mt-1 text-muted">Own time</p>
          </div>
          <div>
            <h2 className="text-[1.75rem] leading-tight">{independentWork.title}</h2>
            <p className="mt-4 max-w-2xl">{independentWork.summary}</p>
            <ul className="mt-5 max-w-2xl divide-y divide-line border-y border-line">
              {caseStudies.map((cs) => (
                <li key={cs.slug} className="py-3">
                  <Link href={`/work/${cs.slug}/`} className="link font-medium">
                    {cs.name}
                  </Link>
                  <span className="ml-2 text-base text-muted">{cs.kind}</span>
                  {known(cs.role) && <span className="mt-0.5 block text-base">{cs.role}.</span>}
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ol>

      <section className="mt-14" aria-labelledby="skills-used">
        <SectionTitle id="skills-used">Where I used each skill</SectionTitle>
        <dl className="mt-2">
          {expertise.map((g) => (
            <div key={g.group} className="grid gap-x-12 gap-y-1 border-b border-line py-3.5 md:grid-cols-[14rem_minmax(0,1fr)]">
              <dt className="font-medium text-ink">{g.group}</dt>
              <dd className="max-w-2xl text-base">{g.evidence}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16" aria-label="Education and certificates">
        <div>
          <SectionTitle>Education and training</SectionTitle>
          <ul className="mt-2">
            {education.map((e) => (
              <li key={e.institution} className="border-b border-line py-5">
                <p className="text-ink">
                  <span className="font-medium">{e.credential}</span>
                  <span className="text-muted">, {e.year}</span>
                </p>
                <p>
                  {"url" in e && e.url ? (
                    <a href={e.url} target="_blank" rel="noopener" className="link">
                      {e.institution}
                    </a>
                  ) : (
                    e.institution
                  )}
                </p>
                <div className="mt-2 text-base text-muted">
                  <Known value={e.detail} render={(v) => v} />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionTitle>Certificates</SectionTitle>
          <ul className="mt-2">
            {certificates.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                <span className="text-ink">{c.title}</span>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener" className="link inline-flex items-center gap-1 text-base">
                    {c.issuer} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-base text-muted">{c.issuer}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
