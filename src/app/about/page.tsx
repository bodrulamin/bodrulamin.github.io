import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";
import { PageHeader, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "How Bodrul Amin got into software, and how he approaches backend and product engineering.",
  alternates: { canonical: "/about/" },
};

/**
 * The journey is built from dated facts. The "How I work" points are drawn
 * from practices visible in the product repos; Bodrul should reword them in
 * his own voice.
 */
const journey = [
  {
    when: "2021",
    text: "Completed the IsDB-BISEW IT Scholarship: 940 hours of enterprise Java, Spring, Hibernate and system design.",
  },
  {
    when: "2022",
    text: "Joined Millennium Information Solution to work on AbabilNG, an Islamic core banking platform, and its SWIFT integration.",
  },
  {
    when: "Now",
    text: "Alongside banking work, building independent projects in my own time: EduCSP, Shongothon, Revolop Commerce and HomeoChamber.",
  },
];

const principles = [
  {
    title: "Keep shared code ignorant of product decisions",
    body: "A shared core library handles sign-in, permissions, storage and forms for several products. Tenancy and other product-specific choices stay out of it, so one product's decisions never become another's constraints.",
  },
  {
    title: "Make the risky operation boring",
    body: "Adding an institution to EduCSP creates its database while the system keeps running. Operations that happen every week should not need an engineer or a maintenance window.",
  },
  {
    title: "Test with real-shaped data, without real consequences",
    body: "Shongothon's test environment runs on a copy of production data with SMS limited to allow-listed numbers and voice calls off. Realistic tests should not message real people.",
  },
  {
    title: "Write down the trade-off",
    body: "Every architecture choice costs something. Naming the cost is what makes the choice reviewable, which is why my case studies list trade-offs next to decisions.",
  },
];

export default function AboutPage() {
  return (
    <div className="shell">
      <PageHeader title="About">
        <div className="mt-6 flex items-center gap-5">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={200}
            height={200}
            className="h-16 w-16 rounded-full border border-line object-cover"
            priority
          />
          <p className="max-w-xl text-[1.0625rem] md:text-lg">
            I&rsquo;m a backend-focused software engineer in {profile.location}. I like systems that keep working when nobody is watching
            them, and I like being responsible for them after launch.
          </p>
        </div>
      </PageHeader>

      <section className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16" aria-label="Background">
        <div className="prose">
          <p>
            My day job is core banking. At Millennium Information Solution I work on AbabilNG, a large Java platform used by Islamic
            banks, where correctness, security and careful SQL matter more than novelty. I build services and APIs in Spring Boot,
            work on authorization with Spring Security and JWT, and help investigate production issues when they happen.
          </p>
          <p>
            Outside work, I build full-stack projects in my own time to go deeper into system design. That is where I learned the
            other half of the job: designing for many customers at once, and keeping systems healthy after release. EduCSP and Shongothon are both multi-tenant
            products, and they made opposite tenancy choices for good reasons. The{" "}
            <Link href="/work/">case studies</Link> explain both.
          </p>
          <p>
            I&rsquo;m now looking for a full-time role where I can bring both: careful backend engineering and an end-to-end view of how systems are built and operated.
          </p>
        </div>

        <div>
          <SectionTitle>Path so far</SectionTitle>
          <ol className="mt-2">
            {journey.map((j) => (
              <li key={j.text} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-line py-3">
                <span className="tabular-nums text-muted">{j.when}</span>
                <span>{j.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="how">
        <SectionTitle id="how">How I work</SectionTitle>
        <div className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title}>
              <h3 className="text-lg">{p.title}</h3>
              <p className="mt-1 text-[0.98rem] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="interests">
        <SectionTitle id="interests">What I&rsquo;m interested in</SectionTitle>
        <p className="mt-4 max-w-2xl">
          Multi-tenant SaaS architecture, database design and performance, permission models for hierarchical organisations, and
          keeping production systems healthy.
        </p>
      </section>
    </div>
  );
}
