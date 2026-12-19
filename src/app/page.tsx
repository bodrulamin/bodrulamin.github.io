import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { profile, yearsOfExperience } from "@/content/profile";
import { caseStudies, otherWork } from "@/content/projects";
import { experience, independentWork } from "@/content/experience";
import { expertise } from "@/content/expertise";
import { getNotes, formatDate } from "@/lib/notes";
import { Button, ProjectGrid, SectionTitle, Status } from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { period } from "@/lib/dates";

export default function Home() {
  const notes = getNotes().slice(0, 3);
  const current = experience.filter((r) => r.end === null).reverse();

  return (
    <>
      {/* Hero: who, what, and the two things a visitor came to do. */}
      <section className="shell pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
          <div className="settle">
            {profile.openToOpportunities && <Status />}
            <p className="mt-5 text-[0.98rem] text-ink">
              <span className="font-semibold">{profile.name}</span>, {profile.role}
              <span className="block text-muted sm:inline">
                <span className="hidden sm:inline">. </span>
                {profile.positioning}
              </span>
            </p>
            <h1 className="mt-3 max-w-[28ch] text-hero">{profile.headline}</h1>
            <ul aria-label="Primary stack" className="mt-5 flex flex-wrap gap-2">
              {profile.techLine.map((t) => (
                <li key={t} className="rounded-[3px] border border-line-strong bg-raised px-2.5 py-0.5 text-[0.9rem] font-medium text-ink">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-relaxed text-body md:text-lg">{profile.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="/work/">View engineering work</Button>
              <Button href={profile.resumePdf} variant="secondary" download="Bodrul_Amin_resume.pdf">
                <Download size={16} aria-hidden="true" /> Download resume (PDF)
              </Button>
              <span className="ml-1 flex items-center gap-1">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="me noopener"
                  className="inline-flex h-10 w-10 items-center justify-center rounded text-muted hover:text-ink"
                  aria-label="LinkedIn profile"
                >
                  <LinkedInIcon size={19} />
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="me noopener"
                  className="inline-flex h-10 w-10 items-center justify-center rounded text-muted hover:text-ink"
                  aria-label="GitHub profile"
                >
                  <GitHubIcon size={19} />
                </a>
              </span>
            </div>
          </div>

          {/* A short spec sheet: the facts a recruiter scans for. */}
          <dl className="settle-late self-end border-t border-ink text-[0.92rem]">
            <div className="border-b border-line py-2.5">
              <dt className="text-muted">Now</dt>
              <dd className="mt-1 space-y-1 text-ink">
                {current.map((r) => (
                  <p key={r.company}>
                    {r.position}, {r.company}
                  </p>
                ))}
              </dd>
            </div>
            <div className="border-b border-line py-2.5">
              <dt className="text-muted">Works with</dt>
              <dd className="mt-1 text-ink">{profile.focus.join(", ")}</dd>
            </div>
            <div className="border-b border-line py-2.5">
              <dt className="text-muted">Experience</dt>
              <dd className="mt-1 text-ink">
                {yearsOfExperience()}+ years, since {profile.careerStart}
              </dd>
            </div>
            <div className="py-2.5">
              <dt className="text-muted">Based in</dt>
              <dd className="mt-1 text-ink">{profile.location}, open to remote</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Selected work */}
      <section className="shell" aria-labelledby="work">
        <SectionTitle
          id="work"
          aside={
            <Link href="/work/" className="link text-[0.95rem]">
              All work
            </Link>
          }
        >
          Selected work
        </SectionTitle>

        <ProjectGrid projects={caseStudies} className="mt-6" />

        <div className="mt-10">
          <h3 className="font-sans text-base font-semibold text-ink">Also</h3>
          <ul className="mt-3 grid gap-x-10 gap-y-4 md:grid-cols-3">
            {otherWork.map((w) => (
              <li key={w.name} className="border-t border-line pt-3">
                <p className="font-serif text-lg text-ink">
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-accent">
                      {w.name}
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    w.name
                  )}
                </p>
                <p className="text-sm text-muted">{w.context}</p>
                <p className="mt-1 text-[0.95rem]">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience snapshot */}
      <section className="shell mt-16" aria-labelledby="experience">
        <SectionTitle
          id="experience"
          aside={
            <Link href="/experience/" className="link text-[0.95rem]">
              Full experience
            </Link>
          }
        >
          Experience
        </SectionTitle>
        <ul className="mt-2">
          {experience.map((r) => (
            <li key={r.company} className="grid gap-1 border-b border-line py-3.5 md:grid-cols-[12rem_1fr_auto] md:gap-8">
              <p className="text-[0.95rem] tabular-nums text-muted">
                {period(r.start, r.end)}
              </p>
              <p className="text-ink">
                <span className="font-medium">{r.position}</span>, {r.company}
              </p>
              <p className="text-[0.95rem] text-muted md:text-right">{r.stack.slice(0, 3).join(", ")}</p>
            </li>
          ))}
          <li className="grid gap-1 border-b border-line py-3.5 md:grid-cols-[12rem_1fr_auto] md:gap-8">
            <p className="text-[0.95rem] text-muted">Outside work</p>
            <p className="text-ink">
              <span className="font-medium">{independentWork.title}</span>:{" "}
              {caseStudies.map((cs, i) => (
                <span key={cs.slug}>
                  {i > 0 && (i === caseStudies.length - 1 ? " and " : ", ")}
                  <Link href={`/work/${cs.slug}/`} className="link">
                    {cs.name}
                  </Link>
                </span>
              ))}
            </p>
            <p className="text-[0.95rem] text-muted md:text-right">Java, Quarkus, PostgreSQL</p>
          </li>
        </ul>
      </section>

      {/* Expertise */}
      <section className="shell mt-16" aria-labelledby="expertise">
        <SectionTitle id="expertise">Technical skills</SectionTitle>
        <p className="mt-3 text-[0.95rem] text-muted">
          <span className="mr-1.5 rounded-[3px] border border-accent bg-accent-soft px-1.5 py-px text-[0.85rem] font-semibold text-ink">Highlighted</span>
          skills are the ones I use every day. Each group says where it was used.
        </p>
        <dl className="mt-2">
          {expertise.map((g) => (
            <div key={g.group} className="grid gap-x-8 gap-y-2 border-b border-line py-3.5 md:grid-cols-[13rem_1fr]">
              <dt className="font-sans font-semibold text-ink">{g.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5" aria-label={g.group}>
                  {g.primary?.map((t) => (
                    <li key={t} className="rounded-[3px] border border-accent bg-accent-soft px-2 py-0.5 text-[0.92rem] font-semibold text-ink">
                      {t}
                      <span className="sr-only"> (daily)</span>
                    </li>
                  ))}
                  {g.items.map((t) => (
                    <li key={t} className="rounded-[3px] border border-line bg-raised px-2 py-0.5 text-[0.92rem] text-body">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-1.5 text-sm text-muted">Used in: {g.evidence}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Notes, only when something is published */}
      {notes.length > 0 && (
        <section className="shell mt-16" aria-labelledby="notes">
          <SectionTitle
            id="notes"
            aside={
              <Link href="/notes/" className="link text-[0.95rem]">
                All notes
              </Link>
            }
          >
            Engineering notes
          </SectionTitle>
          <ul className="mt-2">
            {notes.map((n) => (
              <li key={n.slug} className="border-b border-line py-4">
                <Link href={`/notes/${n.slug}/`} className="group grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8">
                  <span className="text-[0.95rem] text-muted">{formatDate(n.date)}</span>
                  <span>
                    <span className="font-serif text-xl text-ink group-hover:text-accent">
                      {n.title}
                      {n.draft && <span className="ml-2 align-middle font-sans text-xs text-muted">(draft)</span>}
                    </span>
                    <span className="mt-1 block text-[0.98rem]">{n.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Contact */}
      <section className="shell mt-16" aria-labelledby="contact">
        <div className="border-t border-ink pt-8 md:grid md:grid-cols-12 md:gap-12">
          <h2 id="contact" className="text-[clamp(1.9rem,1.4rem+2vw,2.9rem)] leading-[1.1] md:col-span-7">
            Hiring for a full-stack or backend role? I&rsquo;d like to hear about it.
          </h2>
          <div className="mt-6 md:col-span-5 md:mt-1">
            <p>{profile.opportunityNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact/">Get in touch</Button>
              <Button href="/resume/" variant="secondary">
                Read my resume
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
