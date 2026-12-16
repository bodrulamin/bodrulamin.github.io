export const jsonData = {
  aboutMe: "I build enterprise software with Java, Spring Boot, microservices and relational databases, " +
    "and I work across the whole lifecycle: requirements, system design, development, testing, deployment and production support. " +
    "What I care about most is that the result is maintainable, secure and fast.",

  socials: [
    {platform: 'linkedin', label: 'linkedin.com/in/bodrulamin', link: 'https://linkedin.com/in/bodrulamin'},
    {platform: 'github', label: 'github.com/bodrulamin', link: 'https://github.com/bodrulamin'},
    {platform: 'phone', label: '+8801725717136', link: 'tel:+8801725717136'},
  ],

  expertise: [
    {title: 'Core banking and financial systems', text: 'Backend services and business logic for Islamic banking workflows, plus parsing, validation and transformation of SWIFT financial messages.'},
    {title: 'Microservices and REST APIs', text: 'Designing and building scalable services with Spring Boot, Spring MVC, JPA and Hibernate, and modularizing existing applications.'},
    {title: 'Databases and performance', text: 'Relational schema design and complex SQL tuning on Oracle and PostgreSQL to make data access faster.'},
    {title: 'Application security', text: 'Authentication and role-based authorization with Spring Security and JWT, built into enterprise workflows.'},
    {title: 'Production support and delivery', text: 'Debugging, log analysis and root-cause work on live systems. Docker environments and CI/CD release workflows.'},
    {title: 'Products from idea to launch', text: 'Architecture, database, backend and frontend for my own products, from education platforms to organization management.'},
  ],

  projects: [
    {title: 'AbabilNG', subtitle: 'Islamic core banking platform', description: 'A large-scale Java banking platform built on microservices. I develop backend services, REST APIs and database components, and work on security, performance and production issues.', tech: 'Java, Spring Boot, Microservices, Oracle', link: 'https://mislbd.com/ababil/'},
    {title: 'SWIFT Middleware Integration', subtitle: 'Financial messaging', description: 'Integration components that move financial messages securely between middleware and core banking systems. I built the parsing, validation and transformation logic and optimized its throughput.', tech: 'Java, Spring Boot, SWIFT messaging', link: ''},
    {title: 'EduCSP', subtitle: 'Campus solution platform', description: 'An education management platform for schools, madrasas and coaching institutions. I worked across product architecture, backend, database design and application workflows.', tech: 'Product architecture, Backend, Database design', link: 'https://educsp.com'},
    {title: 'Shongothon', subtitle: 'Organization management', description: 'A multi-tenant web and mobile app for organizations with branches and committees: member directories, role-based access and messaging.', tech: 'Quarkus, PostgreSQL, Flutter', link: 'https://shongothon.com'},
    {title: 'Shikkhon', subtitle: 'Educational Android app', description: 'An educational app with more than 10,000 downloads and a 4.9-star rating on Google Play.', tech: 'Mobile', link: 'https://play.google.com/store/apps/details?id=bodrulamin.shikkhon'},
  ],

  experience: [
    {
      designation: 'Software Engineer',
      company: 'Millennium Information Solution Ltd.',
      date: 'May 2022 – Present',
      points: [
        'Develop and maintain AbabilNG, a large-scale Java-based Islamic core banking platform.',
        'Design microservices and REST APIs with Java, Spring Boot, Spring MVC, JPA and Hibernate.',
        'Design relational database structures and optimize complex SQL queries.',
        'Implement authentication and role-based authorization with Spring Security and JWT.',
        'Resolve production issues through log analysis, root-cause investigation and performance tuning.',
        'Review code and give technical guidance to junior developers.',
      ],
    },
  ],

  skills: [
    {group: 'Languages', items: 'Java, SQL, TypeScript, JavaScript'},
    {group: 'Backend', items: 'Spring Boot, Spring MVC, Spring Data, JPA, Hibernate, REST APIs'},
    {group: 'Architecture', items: 'Microservices, Clean Architecture, Enterprise application design'},
    {group: 'Security', items: 'Spring Security, JWT, Role-based access control'},
    {group: 'Databases', items: 'Oracle, PostgreSQL, MySQL'},
    {group: 'Frontend', items: 'Angular, AngularJS, PrimeNG'},
    {group: 'Cloud and DevOps', items: 'AWS (EC2, S3), Docker, CI/CD, Git, Linux'},
  ],

  education: [
    {title: 'IsDB-BISEW IT Scholarship', text: 'Enterprise Systems Analysis & Design (JEE), 940 hours. A fully funded, competitive program.', link: 'https://www.isdb-bisew.org'},
    {title: 'Islamic University, Kushtia', text: 'BSc and MSc', link: ''},
  ],

  certificates: [
    {title: 'Java', by: 'HackerRank', link: 'https://www.hackerrank.com/certificates/79666e56a9e4'},
    {title: 'SQL', by: 'HackerRank', link: 'https://www.hackerrank.com/certificates/eec31e67f4f7'},
    {title: 'JavaScript', by: 'HackerRank', link: 'https://www.hackerrank.com/certificates/efdaa7d2b54e'},
    {title: 'Angular', by: 'HackerRank', link: ''},
    {title: 'Spring Data', by: 'LinkedIn Learning', link: 'https://www.linkedin.com/learning/certificates/fb9988867f08b1715eec2afb7407c8dea871be6f98630e7049251617c119853a'},
  ],
};
