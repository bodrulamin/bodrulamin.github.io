import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { caseStudies, otherWork } from "@/content/projects";
import { experience } from "@/content/experience";
import { expertise } from "@/content/expertise";
import { getNotes, formatDate } from "@/lib/notes";
import { Button, SectionTitle, Shot, Status } from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { period } from "@/lib/dates";

export default function Home() {
  const notes = getNotes().slice(0, 3);
  const current = experience.filter((r) => r.end === null).reverse();

  return (
    <>
      {/* Hero: who, what, and the two things a visitor came to do. */}
      <section className="shell pb-16 pt-14 md:pb-24 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div className="settle">
            {profile.openToOpportunities && <Status />}
            <h1 className="mt-6 max-w-[16ch] text-display">{profile.headline}</h1>
            <p className="mt-7 max-w-[36rem] text-lg leading-relaxed text-body md:text-xl">{profile.intro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/work/">View my work</Button>
              <Button href={profile.resumePdf} variant="secondary" download="Bodrul_Amin_resume.pdf">
                <Download size={16} aria-hidden="true" /> Download resume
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
          <dl className="settle-late self-end border-t border-ink text-[0.95rem]">
            <div className="border-b border-line py-3.5">
              <dt className="text-muted">Now</dt>
              <dd className="mt-1 space-y-1 text-ink">
                {current.map((r) => (
                  <p key={r.company}>
                    {r.position}, {r.company}
                  </p>
                ))}
              </dd>
            </div>
            <div className="border-b border-line py-3.5">
              <dt className="text-muted">Works with</dt>
              <dd className="mt-1 text-ink">{profile.focus.join(", ")}</dd>
            </div>
            <div className="border-b border-line py-3.5">
              <dt className="text-muted">Building software since</dt>
              <dd className="mt-1 text-ink">{profile.careerStartYear}</dd>
            </div>
            <div className="py-3.5">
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

        <ol className="mt-4">
          {caseStudies.map((cs, i) => (
            <li key={cs.slug} className="border-b border-line py-10 md:py-14">
              <article className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                <div className={`md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                  <p className="text-[0.95rem] text-muted">{cs.kind}</p>
                  <h3 className="mt-2 text-[2rem] leading-tight md:text-[2.4rem]">
                    <Link href={`/work/${cs.slug}/`} className="hover:text-accent">
                      {cs.name}
                    </Link>
                  </h3>
                  <p className="mt-4 text-body">{cs.summary}</p>
                  <p className="mt-4 text-[0.92rem] text-muted">{cs.stack.slice(0, 5).join(", ")}</p>
                  <Link
                    href={`/work/${cs.slug}/`}
                    className="mt-6 inline-flex items-center gap-1 font-medium text-ink underline decoration-line-strong underline-offset-[0.35em] hover:decoration-ink"
                  >
                    Read the case study
                    <span className="sr-only"> for {cs.name}</span>
                  </Link>
                </div>
                <Link
                  href={`/work/${cs.slug}/`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`block md:col-span-7 ${cs.cover.frame === "phone" ? "md:px-16 lg:px-24" : ""}`}
                >
                  {cs.cover.frame === "phone" ? (
                    <div className="mx-auto grid max-w-[30rem] grid-cols-2 gap-4">
                      <Shot screen={cs.cover} />
                      <Shot screen={cs.screens[0] ?? cs.cover} className="mt-10" />
                    </div>
                  ) : (
                    <Shot screen={cs.cover} priority={i === 0} />
                  )}
                </Link>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-14">
          <h3 className="font-sans text-base font-semibold text-ink">Also</h3>
          <ul className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-3">
            {otherWork.map((w) => (
              <li key={w.name} className="border-t border-line pt-4">
                <p className="font-serif text-xl text-ink">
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
                <p className="mt-2 text-[0.98rem]">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience snapshot */}
      <section className="shell mt-24" aria-labelledby="experience">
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
            <li key={r.company} className="grid gap-1 border-b border-line py-5 md:grid-cols-[12rem_1fr_auto] md:gap-8">
              <p className="text-[0.95rem] tabular-nums text-muted">
                {period(r.start, r.end)}
              </p>
              <p className="text-ink">
                <span className="font-medium">{r.position}</span>, {r.company}
              </p>
              <p className="text-[0.95rem] text-muted md:text-right">{r.stack.slice(0, 3).join(", ")}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Expertise */}
      <section className="shell mt-24" aria-labelledby="expertise">
        <SectionTitle id="expertise">Technical expertise</SectionTitle>
        <dl className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((g) => (
            <div key={g.group}>
              <dt className="font-sans font-semibold text-ink">{g.group}</dt>
              <dd className="mt-2 leading-relaxed">{g.items.join(", ")}</dd>
              <dd className="mt-2 text-sm text-muted">In: {g.evidence}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Notes, only when something is published */}
      {notes.length > 0 && (
        <section className="shell mt-24" aria-labelledby="notes">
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
              <li key={n.slug} className="border-b border-line py-6">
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
      <section className="shell mt-24" aria-labelledby="contact">
        <div className="border-t border-ink pt-10 md:grid md:grid-cols-12 md:gap-12">
          <h2 id="contact" className="text-[clamp(1.9rem,1.4rem+2vw,2.9rem)] leading-[1.1] md:col-span-7">
            Hiring for a backend or full-stack role? I&rsquo;d like to hear about it.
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
