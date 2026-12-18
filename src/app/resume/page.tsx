import type { Metadata } from "next";
import { Download, Globe, Mail, MapPin, Phone, Printer } from "lucide-react";
import { resume } from "@/content/resume";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "One-page resume of Bodrul Amin, software engineer: Java and Spring Boot, core banking at Millennium Information Solution, and SaaS products.",
  alternates: { canonical: "/resume/" },
};

/** Section heading: small navy label with a rule that runs to the edge. */
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 font-serif text-[1.05rem] font-semibold leading-tight text-accent">
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
    </h2>
  );
}

/**
 * A one-page A4 resume. On screen it sits on the page as a sheet; in print
 * (and in the PDF made from it) the site chrome disappears and the sheet
 * fills the paper. Content lives in src/content/resume.ts.
 */
export default function ResumePage() {
  const c = resume.contact;
  const contacts = [
    { icon: <Phone size={13} aria-hidden="true" />, label: c.phone, href: `tel:${c.phone}` },
    { icon: <Mail size={13} aria-hidden="true" />, label: c.email, href: `mailto:${c.email}` },
    { icon: <Globe size={13} aria-hidden="true" />, label: c.website.label, href: c.website.href },
    { icon: <LinkedInIcon size={12} />, label: c.linkedin.label, href: c.linkedin.href },
    { icon: <GitHubIcon size={12} />, label: c.github.label, href: c.github.href },
    { icon: <MapPin size={13} aria-hidden="true" />, label: c.location, href: null },
  ];

  return (
    <div className="resume-page px-0 pb-16 pt-6 sm:px-5 md:pt-10">
      <div className="no-print mx-auto mb-5 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-5 sm:px-0">
        <p className="text-[0.95rem] text-muted">One page. The PDF is printed from this same page.</p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={resume.pdf}
            download="Bodrul_Amin_resume.pdf"
            className="inline-flex items-center gap-2 rounded-[3px] border border-ink bg-ink px-4 py-2 text-[0.92rem] font-medium text-paper transition-colors hover:border-accent hover:bg-accent"
          >
            <Download size={15} aria-hidden="true" /> Download PDF
          </a>
          <PrintButton>
            <Printer size={15} aria-hidden="true" /> Print
          </PrintButton>
        </div>
      </div>

      <article className="resume-sheet mx-auto max-w-[210mm] bg-raised px-5 py-7 text-[0.9rem] leading-[1.5] text-body sm:border sm:border-line sm:px-[13mm] sm:py-[12mm] sm:shadow-[0_1px_2px_rgba(14,27,51,0.06),0_12px_32px_-12px_rgba(14,27,51,0.14)]">
        {/* Header: name and title, then contact details in even columns underneath. */}
        <header className="border-b-2 border-ink pb-4">
          <div>
            <h1 className="font-serif text-[2.35rem] font-medium leading-none tracking-[-0.015em] text-ink">{resume.name}</h1>
            <p className="mt-2 text-[1rem] text-ink">
              <span className="font-semibold">{resume.title}</span>
              <span className="text-muted">. {resume.focus}</span>
            </p>
          </div>
          {/*
            Equal columns that wrap with the width: three on a wide screen and
            on paper, two on a tablet, one on a phone. Icons line up in each.
          */}
          <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-x-6 gap-y-1 text-[0.82rem]">
            {contacts.map((x) => (
              <li key={x.label}>
                {x.href ? (
                  <a href={x.href} className="inline-flex items-center gap-1.5 text-ink hover:text-accent">
                    <span className="inline-flex w-3.5 justify-center text-muted">{x.icon}</span>
                    {x.label}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <span className="inline-flex w-3.5 justify-center text-muted">{x.icon}</span>
                    {x.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </header>

        <p className="mt-4 text-[0.92rem] leading-[1.55] text-ink">{resume.summary}</p>

        <div className="mt-5 grid gap-6 sm:grid-cols-[minmax(0,1fr)_56mm] sm:gap-7">
          {/* Main column: experience and projects. */}
          <div className="min-w-0 space-y-5">
            <section aria-labelledby="r-exp">
              <Heading>
                <span id="r-exp">Experience</span>
              </Heading>
              {resume.experience.map((job) => (
                <div key={job.company} className="mt-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-sans text-[0.98rem] font-semibold text-ink">
                      {job.role},{" "}
                      <a href={job.href} className="font-normal hover:text-accent">
                        {job.company}
                      </a>
                    </h3>
                    <p className="text-[0.82rem] tabular-nums text-muted">{job.period}</p>
                  </div>
                  <ul className="mt-1.5 space-y-[0.2rem]">
                    {job.points.map((p) => (
                      <li key={p} className="relative pl-3.5">
                        <span aria-hidden="true" className="absolute left-0 top-[0.62em] h-[5px] w-[5px] rounded-full bg-accent/70" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section aria-labelledby="r-proj">
              <Heading>
                <span id="r-proj">Selected projects</span>
              </Heading>
              <ul className="mt-2.5 space-y-2">
                {resume.projects.map((p) => (
                  <li key={p.name} className="break-inside-avoid">
                    <p className="text-ink">
                      <a href={p.href} className="font-semibold hover:text-accent">
                        {p.name}
                      </a>
                      <span className="text-[0.82rem] text-muted"> {p.kind}</span>
                    </p>
                    <p>{p.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Side column: skills, training, education, certificates. */}
          <aside className="min-w-0 space-y-5 sm:border-l sm:border-line sm:pl-6">
            <section aria-labelledby="r-skills">
              <Heading>
                <span id="r-skills">Skills</span>
              </Heading>
              <dl className="mt-2.5 space-y-1.5">
                {resume.skills.map((s) => (
                  <div key={s.group}>
                    <dt className="text-[0.8rem] font-semibold text-ink">{s.group}</dt>
                    <dd className="text-[0.85rem]">{s.items}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="r-train">
              <Heading>
                <span id="r-train">Training</span>
              </Heading>
              <div className="mt-2.5 text-[0.85rem]">
                <p className="font-semibold text-ink">{resume.training.course}</p>
                <p>
                  <a href={resume.training.href} className="hover:text-accent">
                    {resume.training.name}
                  </a>
                  , {resume.training.hours}
                </p>
                <p className="mt-1 text-muted">{resume.training.text}</p>
              </div>
            </section>

            <section aria-labelledby="r-edu">
              <Heading>
                <span id="r-edu">Education</span>
              </Heading>
              <div className="mt-2.5 text-[0.85rem]">
                <p className="font-semibold text-ink">{resume.education.degree}</p>
                <p>{resume.education.name}</p>
              </div>
            </section>

            <section aria-labelledby="r-cert">
              <Heading>
                <span id="r-cert">Certificates</span>
              </Heading>
              <ul className="mt-2.5 space-y-0.5 text-[0.85rem]">
                {resume.certificates.map((x) => (
                  <li key={x.name} className="flex justify-between gap-3">
                    {x.href ? (
                      <a href={x.href} className="font-medium text-ink hover:text-accent">
                        {x.name}
                      </a>
                    ) : (
                      <span className="font-medium text-ink">{x.name}</span>
                    )}
                    <span className="text-muted">{x.issuer}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
