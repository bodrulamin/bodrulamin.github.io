/**
 * The one-page resume shown at /resume/ and printed to
 * public/Bodrul_Amin_resume.pdf (`npm run resume:pdf`).
 *
 * Source: Bodrul's December 2026 CV, shortened. Every line is a fact from
 * that CV; nothing is added. Edit here, then regenerate the PDF.
 */

/** Whole years since May 2022, the start at Millennium. */
function yearsSinceMay2022(now = new Date()) {
  return Math.floor(((now.getFullYear() - 2022) * 12 + now.getMonth() - 4) / 12);
}

export const resume = {
  name: "Bodrul Amin",
  title: "Software Engineer",
  focus: "Full-stack: Java and Spring Boot backends, Angular and Next.js front ends, for banking and SaaS",

  contact: {
    phone: "+8801725717136",
    email: "bodrulaminiu@gmail.com",
    website: { label: "bodrulamin.com", href: "https://bodrulamin.com" },
    linkedin: { label: "linkedin.com/in/bodrulamin", href: "https://www.linkedin.com/in/bodrulamin" },
    github: { label: "github.com/bodrulamin", href: "https://github.com/bodrulamin" },
    location: "Bangladesh",
  },

  summary: `Full-stack software engineer with ${yearsSinceMay2022()}+ years building enterprise software in Java, Spring Boot, microservices, relational databases and Angular. I work on AbabilNG, a large-scale Islamic core banking platform at Millennium Information Solution Ltd., across backend services, business logic, database work, security, performance and production support. Outside work I build independent projects, including EduCSP and Shongothon.`,

  experience: [
    {
      company: "Millennium Information Solution Ltd.",
      href: "https://mislbd.com",
      role: "Software Engineer",
      period: "May 2022 – Present",
      points: [
        "Develop and maintain AbabilNG, a large-scale Java-based Islamic core banking platform",
        "Design and build microservices and RESTful APIs with Java, Spring Boot, Spring MVC, JPA and Hibernate",
        "Implement business logic, validation, authorization and data access for banking workflows",
        "Design relational schemas and optimise complex SQL for application performance",
        "Secure applications with Spring Security, JWT and role-based access control",
        "Contribute to modularization and modernization for scalability, maintainability and code quality",
        "Resolve production issues through debugging, log analysis, root-cause investigation and performance tuning",
        "Review code and guide junior developers; work with product owners, analysts, QA and DevOps across the full SDLC",
        "Work in Docker-based environments and CI/CD release workflows",
      ],
    },
  ],

  projects: [
    {
      name: "AbabilNG",
      kind: "Islamic core banking",
      href: "https://mislbd.com/ababil/",
      text: "Backend services, business logic, REST APIs and database components on a microservices platform, with work on security, validation, performance and production issues.",
    },
    {
      name: "SWIFT Middleware Integration",
      kind: "Financial messaging",
      href: "https://mislbd.com/ababil/",
      text: "Secure financial message processing between middleware and core banking: validation, parsing and transformation, with faster message parsing and processing.",
    },
    {
      name: "EduCSP",
      kind: "Campus solution platform",
      href: "https://educsp.com",
      text: "Designed and developed an education management platform for schools, madrasas and coaching centres, across architecture, backend, database design and workflows.",
    },
    {
      name: "Shongothon",
      kind: "Organisation management SaaS",
      href: "https://shongothon.com",
      text: "Multi-tenant platform for organisations with branches, committees and members: Quarkus REST backend, PostgreSQL and a Flutter app with contact directory, SMS and voice calls.",
    },
    {
      name: "Shikkhon",
      kind: "Educational app",
      href: "https://play.google.com/store/apps/details?id=bodrulamin.shikkhon",
      text: "Educational Android app with 10,000+ downloads and a 4.9-star rating on Google Play.",
    },
  ],

  skills: [
    { group: "Languages", items: "Java, SQL, TypeScript, JavaScript" },
    { group: "Backend", items: "Spring Boot, Spring MVC, Spring Data, JPA, Hibernate, Quarkus, REST APIs" },
    { group: "Architecture", items: "Microservices, Clean Architecture, enterprise application design" },
    { group: "Security", items: "Spring Security, JWT, role-based access control" },
    { group: "Databases", items: "Oracle, PostgreSQL, MySQL" },
    { group: "Frontend", items: "Angular, AngularJS, PrimeNG, Flutter" },
    { group: "DevOps and cloud", items: "Docker, CI/CD, Git, Linux, AWS (EC2, S3)" },
  ],

  training: {
    name: "IsDB-BISEW IT Scholarship",
    href: "https://www.isdb-bisew.org",
    course: "Enterprise Systems Analysis & Design (JEE)",
    hours: "940 hours",
    text: "Fully funded, competitive programme: Spring Boot, Spring Security, Spring Data, Hibernate, UML, microservices design, Oracle and Angular.",
  },

  education: { name: "Islamic University, Kushtia", degree: "BSc and MSc" },

  certificates: [
    { name: "Java", issuer: "HackerRank", href: "https://www.hackerrank.com/certificates/79666e56a9e4" },
    { name: "SQL", issuer: "HackerRank", href: "https://www.hackerrank.com/certificates/eec31e67f4f7" },
    { name: "JavaScript", issuer: "HackerRank", href: "https://www.hackerrank.com/certificates/efdaa7d2b54e" },
    { name: "Angular", issuer: "HackerRank", href: null as string | null },
    {
      name: "Spring Data",
      issuer: "LinkedIn Learning",
      href: "https://www.linkedin.com/learning/certificates/fb9988867f08b1715eec2afb7407c8dea871be6f98630e7049251617c119853a",
    },
  ],

  pdf: "/Bodrul_Amin_resume.pdf",
} as const;
