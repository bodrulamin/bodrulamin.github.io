import { caseStudies, otherWork } from "@/content/projects";
import { PageHeader, ProjectGrid, SectionTitle, WorkList } from "@/components/ui";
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

      <ProjectGrid projects={caseStudies} className="mt-8" />

      <section className="mt-12" aria-labelledby="other">
        <SectionTitle id="other">Other work</SectionTitle>
        <WorkList items={otherWork} className="mt-4" />
      </section>
    </div>
  );
}
