/**
 * Technical expertise, grouped. Each group lists only what appears in real
 * work (resume, product repos). `evidence` says where, so the list stays
 * honest when it changes.
 */
export const expertise = [
  {
    group: "Backend engineering",
    items: ["REST API design", "Business logic and validation", "Authentication and authorization", "Production support and debugging"],
    evidence: "AbabilNG, EduCSP, Shongothon",
  },
  {
    group: "Languages",
    items: ["Java", "SQL", "TypeScript", "JavaScript", "Dart"],
    evidence: "Java daily since 2022",
  },
  {
    group: "Frameworks",
    items: ["Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA", "Hibernate", "Quarkus", "Angular", "Next.js", "Flutter"],
    evidence: "Spring at Millennium, Quarkus and Next.js in EduCSP and Revolop Commerce",
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "Oracle", "MySQL", "Schema design", "Query optimisation"],
    evidence: "Core banking SQL, tenant databases in EduCSP",
  },
  {
    group: "Architecture",
    items: ["Microservices", "Multi-tenant SaaS", "Role-based access control", "Shared platform libraries", "Message processing"],
    evidence: "AbabilNG, EduCSP, Revolop Core, SWIFT middleware",
  },
  {
    group: "Infrastructure and delivery",
    items: ["Docker", "GitLab CI", "Linux servers", "Caddy and Traefik", "Cloudflare", "AWS EC2 and S3"],
    evidence: "Revolop Commerce, EduCSP and Shongothon deployments",
  },
] as const;
