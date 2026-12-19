import { todo, type Maybe } from "@/lib/todo";

/**
 * Who Bodrul is, in one place. Every page reads from here.
 * Rule: facts only. Anything not yet confirmed is a `todo(...)`.
 */
/**
 * Whole years since May 2022, the start at Millennium. Worked out at build
 * time, so the figure moves on by itself with each deploy.
 */
export function yearsOfExperience(now = new Date()): number {
  const months = (now.getFullYear() - 2022) * 12 + (now.getMonth() - 4);
  return Math.floor(months / 12);
}

export const profile = {
  name: "Bodrul Amin",
  role: "Software Engineer",
  url: "https://bodrulamin.com",
  location: "Bangladesh",
  /** Professional experience starts at Millennium, May 2022 (as on the resume). */
  careerStartYear: 2022,
  careerStart: "May 2022",
  /** Shown under the name: the positioning line from the brief. */
  positioning: "Full-stack engineer, strongest on the Java backend",

  headline: "I engineer reliable full-stack systems for banking and SaaS.",
  /** The tech line under the headline: the primary stack, in order. */
  techLine: ["Java", "Spring Boot", "Quarkus", "PostgreSQL", "Microservices", "Angular", "Next.js"],
  /** The headline from the brief, kept for an easy switch. */
  headlineAlt: "Building reliable software systems and scalable SaaS products.",

  intro:
    `Full-stack software engineer with ${yearsOfExperience()}+ years of professional experience building banking software, backend services and production systems in Java and Spring Boot, with Angular on the front end. Outside work I build independent projects from architecture to deployment: Quarkus APIs, Next.js web apps, Flutter mobile apps, payments and AI voice-call broadcasts.`,

  /** Short line used in metadata and social previews. */
  description:
    `Bodrul Amin is a software engineer in Bangladesh with ${yearsOfExperience()}+ years building full-stack systems with a Java and Spring Boot backend: core banking at Millennium Information Solution, and independent multi-tenant projects such as EduCSP, Shongothon, Revolop Commerce and HomeoChamber.`,

  focus: ["Java", "Spring Boot", "Quarkus", "Hibernate", "PostgreSQL", "Oracle"],

  openToOpportunities: true,
  /** Shown next to the status. Keep it honest and short. */
  opportunityNote:
    "Happy to talk about full-stack and backend engineering roles, in Bangladesh or remote.",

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
