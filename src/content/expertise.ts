/**
 * Technical expertise, grouped. Each group lists only what appears in real
 * work (resume, product repos). `evidence` says where, so the list stays
 * honest when it changes.
 */
export const expertise = [
  {
    group: "Core backend engineering",
    items: [
      "REST API design",
      "Business logic and validation",
      "Authentication and authorization",
      "Financial message processing (SWIFT)",
      "Production support and debugging",
    ],
    evidence: "AbabilNG, SWIFT middleware, EduCSP, Shongothon, Revolop Commerce",
  },
  {
    group: "Programming languages",
    items: ["Java", "SQL", "TypeScript", "JavaScript", "Dart"],
    evidence: "Java daily since 2022",
  },
  {
    group: "Frameworks and libraries",
    items: ["Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA", "Hibernate", "Quarkus", "Angular", "Next.js", "Flutter"],
    evidence: "Spring at Millennium; Quarkus, Hibernate Panache and Next.js in EduCSP and Revolop Commerce; Flutter in Shongothon",
  },
  {
    group: "Database engineering",
    items: ["PostgreSQL", "Oracle", "MySQL", "Schema design", "Query optimisation", "Database-per-tenant isolation"],
    evidence: "Core banking SQL at Millennium, one PostgreSQL database per institution in EduCSP",
  },
  {
    group: "Software architecture",
    items: [
      "Microservices",
      "Multi-tenant SaaS",
      "Role-based and hierarchical access control",
      "Shared platform libraries",
      "Event-driven updates inside a service",
    ],
    evidence: "AbabilNG, EduCSP, Shongothon, Revolop Core, Revolop Commerce inventory",
  },
  {
    group: "Infrastructure and DevOps",
    items: ["Docker", "GitLab CI", "Linux servers", "Caddy and Traefik", "Cloudflare", "AWS EC2 and S3"],
    evidence: "Revolop Commerce, EduCSP and Shongothon deployments",
  },
  {
    group: "Testing and development tools",
    items: ["JUnit 5", "Quarkus integration tests", "REST Assured", "Maven", "Git"],
    evidence: "Test suites in EduCSP, Shongothon, Revolop Commerce and Revolop Core",
  },
] as const;
