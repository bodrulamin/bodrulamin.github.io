import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { JetBrains_Mono, Newsreader, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { BackToTop } from "@/components/BackToTop";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { nav, primaryEmail, profile } from "@/content/profile";
import { getNotes } from "@/lib/notes";

/** Editorial serif: headings and long-form reading. */
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Interface text: navigation, labels, buttons, forms. */
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

/** Code blocks only. */
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: `${profile.name}, Software Engineer`,
    template: `%s · ${profile.name}`,
  },
  description: profile.description,
  authors: [{ name: profile.name, url: profile.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.url,
    siteName: profile.name,
    title: `${profile.name}, Software Engineer`,
    description: profile.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: profile.name }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.url,
  image: `${profile.url}${profile.photo}`,
  sameAs: [profile.links.linkedin, profile.links.github],
  knowsAbout: ["Java", "Spring Boot", "Quarkus", "PostgreSQL", "Multi-tenant SaaS", "Backend engineering"],
  address: { "@type": "PostalAddress", addressCountry: "BD" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const hasNotes = getNotes().length > 0;
  const items = nav.filter((n) => !("requiresNotes" in n) || hasNotes).map(({ href, label }) => ({ href, label }));
  const email = primaryEmail();

  return (
    <html lang="en" className={`${newsreader.variable} ${schibsted.variable} ${jetbrains.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader name={profile.name} items={items} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <BackToTop />
        <footer className="no-print mt-16 border-t border-line">
          <div className="shell flex flex-col gap-4 py-8 text-[0.95rem] text-muted md:flex-row md:items-center md:justify-between">
            <p>
              {profile.name}. Software engineer in {profile.location}.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <li>
                <a className="hover:text-ink" href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-1.5 hover:text-ink" href={profile.links.linkedin} rel="me noopener" target="_blank">
                  <LinkedInIcon size={15} /> LinkedIn
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-1.5 hover:text-ink" href={profile.links.github} rel="me noopener" target="_blank">
                  <GitHubIcon size={15} /> GitHub
                </a>
              </li>
              <li>
                <Link className="hover:text-ink" href="/resume/">
                  Resume
                </Link>
              </li>
            </ul>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
