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
    when: "2020",
    text: "Started as a junior software engineer at Al-Khwarizmi Software Lab, building Android apps in Java.",
  },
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
    text: "Founded Revolop Technologies to build SaaS products of our own: EduCSP, Shongothon, Revolop Commerce and Revolop Ebook.",
  },
];

const principles = [
  {
    title: "Keep shared code ignorant of product decisions",
    body: "Revolop Core handles sign-in, permissions, storage and forms for several products. Tenancy and other product-specific choices stay out of it, so one product's decisions never become another's constraints.",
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
        <div className="mt-8 flex items-center gap-5">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={200}
            height={200}
            className="h-20 w-20 rounded-full border border-line object-cover"
            priority
          />
          <p className="max-w-xl text-lg">
            I&rsquo;m a backend-focused software engineer in {profile.location}. I like systems that keep working when nobody is watching
            them, and I like being responsible for them after launch.
          </p>
        </div>
      </PageHeader>

      <section className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20" aria-label="Background">
        <div className="prose">
          <p>
            My day job is core banking. At Millennium Information Solution I work on AbabilNG, a large Java platform used by Islamic
            banks, where correctness, security and careful SQL matter more than novelty. I build services and APIs in Spring Boot,
            work on authorization with Spring Security and JWT, and help investigate production issues when they happen.
          </p>
          <p>
            Outside it, I founded Revolop Technologies. That is where I learned the other half of the job: deciding what to build,
            designing for many customers at once, and running the systems afterwards. EduCSP and Shongothon are both multi-tenant
            products, and they made opposite tenancy choices for good reasons. The{" "}
            <Link href="/work/">case studies</Link> explain both.
          </p>
          <p>
            I&rsquo;m now looking for a team where I can bring both sides: careful backend engineering and an owner&rsquo;s view of the product.
          </p>
        </div>

        <div>
          <SectionTitle>Path so far</SectionTitle>
          <ol className="mt-2">
            {journey.map((j) => (
              <li key={j.text} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-line py-4">
                <span className="tabular-nums text-muted">{j.when}</span>
                <span>{j.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="how">
        <SectionTitle id="how">How I work</SectionTitle>
        <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title}>
              <h3 className="text-xl">{p.title}</h3>
              <p className="mt-2 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="interests">
        <SectionTitle id="interests">What I&rsquo;m interested in</SectionTitle>
        <p className="mt-6 max-w-2xl">
          Multi-tenant SaaS architecture, database design and performance, permission models for hierarchical organisations, and
          the operational side of running small products well.
        </p>
      </section>
    </div>
  );
}
