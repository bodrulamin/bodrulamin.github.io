/**
 * Technical skills, grouped. Each group lists only what appears in real work
 * (resume, product repos). `evidence` says where, so the list stays honest
 * when it changes. `primary` marks the skills used every day, which the page
 * shows with more weight. No percentage bars: they measure nothing.
 */
export type SkillGroup = {
  group: string;
  primary?: readonly string[];
  items: readonly string[];
  evidence: string;
};

export const expertise: readonly SkillGroup[] = [
  {
    group: "Primary backend",
    primary: ["Java", "Spring Boot", "Quarkus"],
    items: ["Spring MVC", "SQL"],
    evidence: "Java and Spring Boot daily at Millennium since 2022; Quarkus in EduCSP, Shongothon, Revolop Commerce and HomeoChamber",
  },
  {
    group: "Backend technologies",
    items: ["Hibernate", "JPA and Spring Data", "Hibernate Panache", "REST APIs", "Spring Security", "JWT", "Role-based access control", "Flyway"],
    evidence: "AbabilNG, SWIFT middleware and the independent projects",
  },
  {
    group: "Frontend and mobile",
    primary: ["Angular", "Next.js", "TypeScript"],
    items: ["AngularJS", "PrimeNG", "TanStack Query", "JavaScript", "Flutter"],
    evidence: "Angular at Millennium; Next.js in EduCSP, Revolop Commerce and HomeoChamber; Flutter in Shongothon",
  },
  {
    group: "Integrations",
    primary: ["AI voice (ElevenLabs)", "Voice-call broadcast"],
    items: ["SMS gateways", "SSLCommerz payments", "Courier API (Steadfast)", "Signed webhooks", "ZKTeco attendance devices"],
    evidence: "ElevenLabs text-to-speech and bulk voice calls in EduCSP, Shongothon and HomeoChamber; payments and devices in EduCSP and Revolop Commerce",
  },
  {
    group: "Databases",
    primary: ["PostgreSQL", "Oracle"],
    items: ["MySQL", "Schema design", "Query optimisation", "Row-level security"],
    evidence: "Core banking SQL at Millennium; PostgreSQL in every independent project",
  },
  {
    group: "Architecture",
    primary: ["Microservices", "Multi-tenant SaaS"],
    items: ["Database-per-tenant isolation", "Hierarchical access control", "Event-driven updates", "Shared platform libraries"],
    evidence: "AbabilNG, EduCSP, Shongothon, Revolop Commerce, HomeoChamber",
  },
  {
    group: "DevOps and tools",
    primary: ["Docker", "GitLab CI"],
    items: ["AWS (EC2, S3)", "Git", "Linux", "Cloudflare", "Traefik and Caddy", "Maven"],
    evidence: "Docker and CI/CD at Millennium; GitLab CI deployments for the independent projects",
  },
  {
    group: "Testing",
    items: ["JUnit 5", "REST Assured", "Quarkus integration tests"],
    evidence: "Test suites in EduCSP, Shongothon, Revolop Commerce and HomeoChamber",
  },
];
