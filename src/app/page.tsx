import Image from "next/image";
import Link from "next/link";
import { Download, Mail, MapPin } from "lucide-react";
import { primaryEmail, profile, yearsOfExperience } from "@/content/profile";
import { caseStudies, otherWork } from "@/content/projects";
import { experience, independentWork } from "@/content/experience";
import { expertise } from "@/content/expertise";
import { getNotes, formatDate } from "@/lib/notes";
import { Button, ProjectGrid, SectionTitle, WorkList } from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { period } from "@/lib/dates";

export default function Home() {
  const notes = getNotes().slice(0, 3);
  const email = primaryEmail();

  const facts = [
    { value: `${yearsOfExperience()}+ years`, label: `Professional experience, since ${profile.careerStart}` },
    { value: "Core banking", label: "AbabilNG, at Millennium Information Solution" },
    { value: `${caseStudies.length} projects`, label: "Independent, built in my own time" },
    { value: "Java, Spring Boot", label: "Main stack, with Quarkus and PostgreSQL" },
  ];

  const contactLink = "inline-flex items-center gap-1.5 hover:text-accent hover:underline";
  const contacts = (
    <>
      <li className="inline-flex items-center gap-1.5">
        <MapPin size={15} aria-hidden="true" className="text-accent" /> {profile.location}
      </li>
      <li>
        <a href={`mailto:${email}`} className={contactLink}>
          <Mail size={15} aria-hidden="true" className="text-accent" /> {email}
        </a>
      </li>
      <li>
        <a href={profile.links.linkedin} target="_blank" rel="me noopener" className={contactLink}>
          <LinkedInIcon size={15} /> LinkedIn
        </a>
      </li>
      <li>
        <a href={profile.links.github} target="_blank" rel="me noopener" className={contactLink}>
          <GitHubIcon size={15} /> GitHub
        </a>
      </li>
    </>
  );

  return (
    <>
      {/* Who, what, and the two things a visitor came to do. */}
      <section className="shell settle pt-8 md:pt-12" aria-label="Introduction">
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={200}
            height={200}
            priority
            className="h-[5.5rem] w-[4.6rem] shrink-0 rounded-[6px] border border-line-strong object-cover sm:h-28 sm:w-[5.9rem]"
          />
          <div className="min-w-0">
            <h1 className="text-hero">{profile.name}</h1>
            <p className="mt-1 text-lg font-semibold leading-snug text-body">{profile.headline}</p>
            <ul className="mt-2.5 hidden flex-wrap gap-x-5 gap-y-1 text-base text-muted sm:flex">{contacts}</ul>
          </div>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-base text-muted sm:hidden">{contacts}</ul>

        <p className="mt-6 max-w-[46rem]">{profile.intro}</p>

        <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.value} className="flex flex-col rounded-[4px] border border-t-2 border-line border-t-accent bg-sunken px-3.5 py-2.5">
              <dt className="order-2 mt-0.5 text-sm text-muted">{f.label}</dt>
              <dd className="font-bold text-accent-dark">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/work/">View engineering work</Button>
          <Button href={profile.resumePdf} variant="secondary" download="Bodrul_Amin_resume.pdf">
            <Download size={16} aria-hidden="true" /> Download resume (PDF)
          </Button>
        </div>
      </section>

      {/* Selected work */}
      <section className="shell mt-12" aria-labelledby="work">
        <SectionTitle
          id="work"
          aside={
            <Link href="/work/" className="link text-base">
              All work
            </Link>
          }
        >
          Selected work
        </SectionTitle>

        <ProjectGrid projects={caseStudies} className="mt-6" />

        <h3 className="mt-8 text-base">Also</h3>
        <WorkList items={otherWork} className="mt-3" />
      </section>

      {/* Experience snapshot */}
      <section className="shell mt-12" aria-labelledby="experience">
        <SectionTitle
          id="experience"
          aside={
            <Link href="/experience/" className="link text-base">
              Full experience
            </Link>
          }
        >
          Experience
        </SectionTitle>
        <ul className="mt-4 space-y-5">
          {experience.map((r) => (
            <li key={r.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-[1.0625rem] text-ink">{r.position}</h3>
                <p className="text-base tabular-nums text-muted">{period(r.start, r.end)}</p>
              </div>
              <p className="text-base italic text-muted">{r.company}</p>
              <p className="mt-1.5 max-w-[46rem]">{r.summary}</p>
            </li>
          ))}
          <li>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-[1.0625rem] text-ink">{independentWork.title}</h3>
              <p className="text-base text-muted">Outside work</p>
            </div>
            <p className="mt-1.5 max-w-[46rem]">{independentWork.summary}</p>
          </li>
        </ul>
      </section>

      {/* Expertise */}
      <section className="shell mt-12" aria-labelledby="expertise">
        <SectionTitle
          id="expertise"
          aside={
            <Link href="/experience/#skills-used" className="link text-base">
              Where I used them
            </Link>
          }
        >
          Technical skills
        </SectionTitle>
        <p className="mt-3 text-base text-muted">The highlighted ones are my main skills.</p>
        <dl className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {expertise.map((g) => (
            <div key={g.group}>
              <dt className="font-semibold text-ink">{g.group}</dt>
              <dd className="mt-1 text-base leading-relaxed">
                {g.primary?.map((t) => (
                  <span key={t}>
                    <strong className="mr-1 rounded-[3px] bg-accent-soft px-1.5 py-0.5 font-semibold text-accent">{t}</strong>
                    <span className="sr-only">,</span>{" "}
                  </span>
                ))}
                {g.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Notes, only when something is published */}
      {notes.length > 0 && (
        <section className="shell mt-12" aria-labelledby="notes">
          <SectionTitle
            id="notes"
            aside={
              <Link href="/notes/" className="link text-base">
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
                  <span className="text-base text-muted">{formatDate(n.date)}</span>
                  <span>
                    <span className="font-semibold text-xl text-ink group-hover:text-accent">
                      {n.title}
                      {n.draft && <span className="ml-2 align-middle font-sans text-sm text-muted">(draft)</span>}
                    </span>
                    <span className="mt-1 block text-base">{n.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Contact */}
      <section className="shell mt-12" aria-labelledby="contact">
        <SectionTitle id="contact">Get in touch</SectionTitle>
        <p className="mt-4 max-w-[46rem]">
          Questions about a project, a case study or anything on this site are welcome. Email is the quickest way to reach me.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href="/contact/">Get in touch</Button>
          <Button href="/resume/" variant="secondary">
            Read my resume
          </Button>
        </div>
      </section>
    </>
  );
}
