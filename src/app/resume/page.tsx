import type { Metadata } from "next";
import { Download, Printer } from "lucide-react";
import { profile, primaryEmail } from "@/content/profile";
import { certificates, education, experience, independentWork } from "@/content/experience";
import { known } from "@/lib/todo";
import { caseStudies, otherWork } from "@/content/projects";
import { expertise } from "@/content/expertise";
import { Button, Status } from "@/components/ui";
import { Known } from "@/components/Todo";
import { period } from "@/lib/dates";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Bodrul Amin, software engineer: experience, projects, skills and education.",
  alternates: { canonical: "/resume/" },
};

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="border-b border-ink pb-1.5 font-sans text-[0.95rem] font-semibold text-ink">{children}</h2>;
}

export default function ResumePage() {
  const email = primaryEmail();
  return (
    <div className="shell max-w-4xl">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-line py-6">
        <p className="text-[0.95rem] text-muted">The same content as the PDF, readable on any screen.</p>
        <div className="flex flex-wrap gap-3">
          <Button href={profile.resumePdf} download="Bodrul_Amin_resume.pdf">
            <Download size={16} aria-hidden="true" /> Download PDF
          </Button>
          <PrintButton>
            <Printer size={16} aria-hidden="true" /> Print
          </PrintButton>
        </div>
      </div>

      <header className="pt-12">
        <h1 className="text-[clamp(2.4rem,1.8rem+2.4vw,3.4rem)] leading-none">{profile.name}</h1>
        <p className="mt-3 text-lg text-ink">
          {profile.role}. {profile.positioning}.
        </p>
        <p className="mt-3 text-[0.95rem] text-muted">
          {profile.location} &middot;{" "}
          <a className="link" href={`mailto:${email}`}>
            {email}
          </a>{" "}
          &middot;{" "}
          <a className="link" href={profile.links.linkedin}>
            linkedin.com/in/bodrulamin
          </a>{" "}
          &middot;{" "}
          <a className="link" href={profile.links.github}>
            github.com/bodrulamin
          </a>
        </p>
        <p className="mt-6 max-w-3xl">{profile.intro}</p>
        {profile.openToOpportunities && (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Status />
            <span className="text-[0.95rem] text-muted">{profile.opportunityNote}</span>
          </div>
        )}
      </header>

      <section className="mt-10">
        <H>Experience</H>
        {experience.map((r) => (
          <div key={r.company} className="mt-5 break-inside-avoid">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="font-sans text-lg font-semibold">
                {r.position}, {r.company}
              </h3>
              <p className="text-[0.95rem] tabular-nums text-muted">
                {period(r.start, r.end)}
              </p>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {r.responsibilities.map((item, i) => (
                <Known key={i} value={item} render={(v) => <li>{v}</li>} />
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-5 break-inside-avoid">
          <h3 className="font-sans text-lg font-semibold">{independentWork.title}</h3>
          <p className="mt-1">{independentWork.summary}</p>
        </div>
      </section>

      <section className="mt-10">
        <H>Selected projects</H>
        <ul className="mt-4 space-y-3">
          {caseStudies.map((cs) => (
            <li key={cs.slug}>
              <span className="font-semibold text-ink">{cs.name}.</span> {cs.summary}{" "}
              {known(cs.role) && <span>{cs.role}. </span>}
              <span className="text-muted">{cs.stack.slice(0, 5).join(", ")}.</span>
            </li>
          ))}
          {otherWork.map((w) => (
            <li key={w.name}>
              <span className="font-semibold text-ink">{w.name}.</span> {w.body}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <H>Skills</H>
        <dl className="mt-4 grid gap-y-2 sm:grid-cols-[13rem_1fr]">
          {expertise.map((g) => (
            <div key={g.group} className="contents">
              <dt className="font-semibold text-ink">{g.group}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 grid gap-10 sm:grid-cols-2">
        <div>
          <H>Education and training</H>
          <ul className="mt-4 space-y-3">
            {education.map((e) => (
              <li key={e.institution}>
                <p className="font-semibold text-ink">{e.credential}</p>
                <p>
                  {e.institution}, {e.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <H>Certificates</H>
          <ul className="mt-4 space-y-1">
            {certificates.map((c) => (
              <li key={c.title}>
                {c.url ? (
                  <a className="link" href={c.url}>
                    {c.title}
                  </a>
                ) : (
                  c.title
                )}
                , {c.issuer}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
