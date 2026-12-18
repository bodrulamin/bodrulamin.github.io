import { todo, type Maybe } from "@/lib/todo";

/**
 * Who Bodrul is, in one place. Every page reads from here.
 * Rule: facts only. Anything not yet confirmed is a `todo(...)`.
 */
export const profile = {
  name: "Bodrul Amin",
  role: "Software Engineer",
  url: "https://bodrulamin.com",
  location: "Bangladesh",
  /** Professional experience starts at Millennium, May 2022 (as on the resume). */
  careerStartYear: 2022,

  headline: "I build backend systems for banking platforms and SaaS products.",
  /** The headline from the brief, kept for an easy switch. */
  headlineAlt: "Building reliable software systems and scalable SaaS products.",

  intro:
    "I'm a software engineer working mostly in Java and Spring Boot. I work on AbabilNG, an Islamic core banking platform, at Millennium Information Solution. I also founded Revolop Technologies, where we build and run our own SaaS products, including EduCSP for schools and Shongothon for organisations that run through branches.",

  /** Short line used in metadata and social previews. */
  description:
    "Bodrul Amin is a software engineer in Bangladesh building backend systems in Java and Spring Boot: core banking at Millennium Information Solution, and SaaS products as founder of Revolop Technologies.",

  focus: ["Java", "Spring Boot", "Quarkus", "PostgreSQL", "Multi-tenant SaaS"],

  openToOpportunities: true,
  /** Shown next to the status. Keep it honest and short. */
  opportunityNote:
    "Open to backend and full-stack roles in Bangladesh and remote-first teams.",

  email: "bodrulaminiu@gmail.com",
  /** A hello@bodrulamin.com address would look more professional. */
  emailPreferred: todo(
    "Optional: set up hello@bodrulamin.com (Cloudflare Email Routing) and use it here.",
  ) as Maybe<string>,

  links: {
    linkedin: "https://www.linkedin.com/in/bodrulamin",
    github: "https://github.com/bodrulamin",
  },

  /**
   * Contact form endpoint (Formspree, Web3Forms or a Cloudflare Worker that
   * accepts a JSON POST). Until one is set, the form opens the visitor's
   * email app with the message filled in.
   */
  contactFormEndpoint: null as string | null,

  resumePdf: "/Bodrul_Amin_resume.pdf",
  photo: "/photo.jpeg",
} as const;

export function primaryEmail(): string {
  const preferred = profile.emailPreferred;
  return typeof preferred === "string" ? preferred : profile.email;
}

export const nav = [
  { href: "/work/", label: "Work" },
  { href: "/experience/", label: "Experience" },
  { href: "/about/", label: "About" },
  { href: "/notes/", label: "Notes", requiresNotes: true },
  { href: "/resume/", label: "Resume" },
  { href: "/contact/", label: "Contact" },
] as const;
