import { todo, type Maybe } from "@/lib/todo";

export type Role = {
  company: string;
  companyUrl?: string;
  position: string;
  location: Maybe<string>;
  start: Maybe<string>;
  end: string | null; // null = present
  summary: string;
  responsibilities: readonly Maybe<string>[];
  /** Only outcomes that can be verified. */
  outcomes: readonly Maybe<string>[];
  stack: readonly string[];
};

/**
 * Career, newest first. Sources: the December 2026 resume and the bdjobs
 * profile. Nothing here is inferred.
 */
export const experience: readonly Role[] = [
  {
    company: "Revolop Technologies",
    companyUrl: "https://www.revolop.com",
    position: "Founder & CEO",
    location: "Dhaka, Bangladesh",
    start: todo("Month and year Revolop started, e.g. 'Mar 2024'"),
    end: null,
    summary:
      "A software company that builds its own SaaS products and custom software for clients.",
    responsibilities: [
      "Lead product and engineering for EduCSP, Shongothon, Revolop Commerce and Revolop Ebook",
      "Maintain Revolop Core, the shared Java and TypeScript library behind the products: authentication, role-based access, storage, configuration and a dynamic form engine",
      "Deliver client projects, from proposal to launch and support",
    ],
    outcomes: [
      "Client work live in production, including techsoukdhaka.com, bazarnibo.com and rofsansir.com",
      todo("Verified figures you're happy to publish: number of institutions on EduCSP, organisations on Shongothon, team size"),
    ],
    stack: ["Java", "Quarkus", "PostgreSQL", "Next.js", "TypeScript", "Flutter", "Docker", "GitLab CI"],
  },
  {
    company: "Millennium Information Solution Ltd.",
    companyUrl: "https://mislbd.com",
    position: "Software Engineer",
    location: "Kawran Bazar, Dhaka",
    start: "May 2022",
    end: null,
    summary:
      "Work on AbabilNG, a large-scale Java-based Islamic core banking platform, and the middleware that connects it to SWIFT.",
    responsibilities: [
      "Design and build microservices and REST APIs with Java, Spring Boot, Spring MVC, JPA and Hibernate",
      "Implement business logic, validation, authorization and data access for banking workflows",
      "Design relational schemas and optimise complex SQL on Oracle and PostgreSQL",
      "Implement authentication and role-based authorization with Spring Security and JWT",
      "Build SWIFT message validation, parsing and transformation between middleware and core banking",
      "Production support: debugging, log analysis, root-cause investigation and performance tuning",
      "Code reviews and technical guidance for junior developers",
    ],
    outcomes: [],
    stack: ["Java", "Spring Boot", "Spring Security", "JPA", "Hibernate", "Oracle", "PostgreSQL", "Angular", "Docker"],
  },
  {
    company: "Al-Khwarizmi Software Lab",
    position: "Junior Software Engineer",
    location: "Kalyanpur, Dhaka",
    start: "Dec 2020",
    end: "Apr 2022",
    summary: "Android application development in Java.",
    responsibilities: [
      todo("Two or three lines on what you built at Al-Khwarizmi Software Lab"),
    ],
    outcomes: [],
    stack: ["Java", "Android"],
  },
];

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
