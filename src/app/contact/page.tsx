import type { Metadata } from "next";
import { profile, primaryEmail } from "@/content/profile";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { PageHeader, Status } from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Bodrul Amin about backend and full-stack software engineering roles.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const email = primaryEmail();
  return (
    <div className="shell">
      <PageHeader title="Contact" lede="The quickest way to reach me is email. For a role, a line about the team and the problem is plenty to start.">
        {profile.openToOpportunities && (
          <div className="mt-6">
            <Status />
            <p className="mt-2 text-[0.95rem] text-muted">{profile.opportunityNote}</p>
          </div>
        )}
      </PageHeader>

      <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-20">
        <aside>
          <h2 className="font-sans text-base font-semibold text-ink">Email</h2>
          <p className="mt-2 font-serif text-2xl text-ink">
            <a href={`mailto:${email}`} className="break-all hover:text-accent">
              {email}
            </a>
          </p>
          <CopyEmail email={email} />

          <h2 className="mt-10 font-sans text-base font-semibold text-ink">Elsewhere</h2>
          <ul className="mt-3 space-y-3">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="me noopener" className="inline-flex items-center gap-2.5 hover:text-ink">
                <LinkedInIcon /> linkedin.com/in/bodrulamin
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="me noopener" className="inline-flex items-center gap-2.5 hover:text-ink">
                <GitHubIcon /> github.com/bodrulamin
              </a>
            </li>
          </ul>
        </aside>

        <section aria-labelledby="form">
          <h2 id="form" className="font-sans text-base font-semibold text-ink">
            Send a message
          </h2>
          <div className="mt-5">
            <ContactForm email={email} endpoint={profile.contactFormEndpoint} />
          </div>
        </section>
      </div>
    </div>
  );
}
