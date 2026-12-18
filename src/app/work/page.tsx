import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, otherWork } from "@/content/projects";
import { PageHeader, SectionTitle, Shot } from "@/components/ui";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies: EduCSP, Shongothon and Revolop Technologies, plus core banking work on AbabilNG.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <div className="shell">
      <PageHeader
        title="Work"
        lede="Each case study is written like a design doc: the problem, the architecture, the decisions and what they cost."
      />

      <ul className="mt-6">
        {caseStudies.map((cs) => (
          <li key={cs.slug} className="border-b border-line py-10">
            <Link href={`/work/${cs.slug}/`} className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-5">
                <p className="text-[0.95rem] text-muted">{cs.kind}</p>
                <h2 className="mt-2 text-[2rem] leading-tight group-hover:text-accent md:text-[2.3rem]">{cs.name}</h2>
                <p className="mt-3">{cs.summary}</p>
                <p className="mt-3 text-[0.92rem] text-muted">{cs.stack.join(", ")}</p>
              </div>
              <div className="md:col-span-7">
                {cs.cover.frame === "phone" ? (
                  <div className="mx-auto grid max-w-sm grid-cols-2 gap-4">
                    <Shot screen={cs.cover} />
                    <Shot screen={cs.screens[0] ?? cs.cover} className="mt-8" />
                  </div>
                ) : (
                  <Shot screen={cs.cover} />
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-20" aria-labelledby="other">
        <SectionTitle id="other">Other work</SectionTitle>
        <ul className="mt-2">
          {otherWork.map((w) => (
            <li key={w.name} className="grid gap-2 border-b border-line py-6 md:grid-cols-[16rem_1fr] md:gap-8">
              <div>
                <p className="font-serif text-xl text-ink">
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
