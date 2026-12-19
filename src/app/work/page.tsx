import { ArrowUpRight } from "lucide-react";
import { caseStudies, otherWork } from "@/content/projects";
import { PageHeader, ProjectGrid, SectionTitle } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Case studies and projects",
  description:
    "Case studies: EduCSP, Shongothon, Revolop Commerce and HomeoChamber, plus core banking work on AbabilNG.",
  path: "/work/",
});

export default function WorkPage() {
  return (
    <div className="shell">
      <PageHeader
        title="Work"
        lede="Each case study is written like a design doc: the problem, the architecture, the decisions and what they cost."
      />

      <ProjectGrid projects={caseStudies} className="mt-10" />

      <section className="mt-16" aria-labelledby="other">
        <SectionTitle id="other">Other work</SectionTitle>
        <ul className="mt-2">
          {otherWork.map((w) => (
            <li key={w.name} className="grid gap-1 border-b border-line py-4 md:grid-cols-[16rem_1fr] md:gap-8">
              <div>
                <p className="font-serif text-lg text-ink">
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-accent">
                      {w.name} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    w.name
                  )}
                </p>
                <p className="text-sm text-muted">{w.context}</p>
              </div>
              <p>{w.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
