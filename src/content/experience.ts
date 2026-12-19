import { todo, type Maybe } from "@/lib/todo";

export type Role = {
  company: string;
  companyUrl?: string;
  position: string;
  location: Maybe<string>;
  start: Maybe<string>;
  end: string | null; // null = present
  /** Titles held at this company, newest first, when there was a promotion. */
  progression?: readonly { title: string; period: string }[];
  summary: string;
  responsibilities: readonly Maybe<string>[];
  /** Only outcomes that can be verified. */
  outcomes: readonly Maybe<string>[];
  stack: readonly string[];
};

/**
 * Career, newest first. Source: the December 2026 resume. Nothing here is inferred.
 */
export const experience: readonly Role[] = [
  {
    company: "Millennium Information Solution Ltd.",
    companyUrl: "https://mislbd.com",
    position: "Software Engineer",
    location: "Mirpur-2, Dhaka",
    start: "May 2022",
    end: null,
    progression: [
      { title: "Software Engineer", period: "Aug 2024 – present" },
      { title: "Assistant Software Engineer", period: "May 2022 – Jul 2024" },
    ],
    summary:
      "Software engineer on AbabilNG, a large-scale Java platform for Islamic core banking, working mainly on its backend services and on the middleware that connects it to the SWIFT network.",
    responsibilities: [
      "Build and maintain microservices and REST APIs for core banking modules in Java, Spring Boot, Spring MVC, JPA and Hibernate",
      "Turn banking rules into business logic, with validation, authorization and data access for each workflow",
      "Integrate with SWIFT: validate, parse and transform financial messages between the middleware and the core banking system",
      "Design relational schemas and optimise complex SQL on Oracle and PostgreSQL",
      "Secure APIs with Spring Security, JWT and role-based access control",
      "Resolve production issues through log analysis, root-cause investigation and performance tuning",
      "Keep the codebase maintainable through code reviews and technical guidance for junior developers",
      "Work across the full development cycle, from requirements to release, with Docker and CI/CD",
    ],
    outcomes: [],
    stack: ["Java", "Spring Boot", "Spring Security", "JPA", "Hibernate", "Oracle", "PostgreSQL", "Angular", "Docker"],
  },
];

/**
 * Independent product work, done alongside the job. Shown as products, not
 * as a company role (Bodrul's decision, 18 Dec 2026). Roles come from the
 * repositories' commit history.
 */
export const independentWork = {
  title: "Independent projects",
  summary:
    "Full-stack products I build outside working hours to go deeper into system design, from the architecture and the Java backend to the web and mobile apps and the deployments.",
  products: ["educsp", "shongothon", "revolop-commerce"],
} as const;

export const education = [
  {
    institution: "IsDB-BISEW IT Scholarship Programme",
    url: "https://www.isdb-bisew.org",
    credential: "Enterprise Systems Analysis & Design (JEE)",
    detail:
      "940 hours, fully funded and competitive. Spring Boot, Spring Security, Spring Data, Hibernate, UML, Oracle and Angular, through project work.",
    year: "2021",
  },
  {
    institution: "Islamic University, Kushtia",
    credential: "BSc and MSc",
    detail: todo("Subject of the BSc and MSc, and the MSc year"),
    year: "BSc 2016",
  },
] as const;

export const certificates = [
  { title: "Java", issuer: "HackerRank", url: "https://www.hackerrank.com/certificates/79666e56a9e4" },
  { title: "SQL", issuer: "HackerRank", url: "https://www.hackerrank.com/certificates/eec31e67f4f7" },
  { title: "JavaScript", issuer: "HackerRank", url: "https://www.hackerrank.com/certificates/efdaa7d2b54e" },
  { title: "Angular", issuer: "HackerRank", url: null as string | null },
  {
    title: "Spring Data",
    issuer: "LinkedIn Learning",
    url: "https://www.linkedin.com/learning/certificates/fb9988867f08b1715eec2afb7407c8dea871be6f98630e7049251617c119853a",
  },
] as const;
