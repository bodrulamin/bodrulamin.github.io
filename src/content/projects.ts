import { todo, type Maybe } from "@/lib/todo";

/**
 * Case studies, written as engineering design docs.
 *
 * Sources: the product repos (revolop-institute-workspace, shongothon,
 * revolop-commerce) and the public copy on revolop.com. Revolop's own
 * publishing rules apply here too:
 *   - screenshots come from demo tenants with made-up data, never a customer's
 *   - a client that revolop.com keeps anonymous is never named
 * Unknown facts (dates, your exact role, usage figures) are `todo(...)`.
 */

export type Screen = {
  src: string;
  alt: string;
  caption: string;
  /** desktop = 16:9-ish capture, phone/tablet = portrait device capture */
  frame: "desktop" | "phone" | "tablet";
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  name: string;
  kind: string;
  /** Page title for search results: the name, then what people would search for. */
  seoTitle: string;
  /** Maturity, shown as a label when the product is not yet proven in use. */
  stage?: string;
  /** One line: what it is and who it's for. */
  summary: string;
  period: Maybe<string>;
  role: Maybe<string>;
  links: { label: string; href: string }[];
  stack: readonly string[];
  cover: Screen;
  overview: string;
  problem: string;
  solution: string;
  /** Plain-text fallback diagram; case studies with a drawn diagram (components/diagrams) show that instead. */
  architecture: { diagram: string; notes: readonly string[] };
  challenges: readonly { title: string; body: string }[];
  decisions: readonly { decision: string; why: string; tradeoff: string }[];
  outcomes: readonly Maybe<string>[];
  screens: readonly Screen[];
};

const educspShot = (file: string, alt: string, caption: string): Screen => ({
  src: `/work/educsp/${file}.webp`,
  alt,
  caption,
  frame: "desktop",
  width: 1440,
  height: 780,
});

const phone = (file: string, alt: string, caption: string): Screen => ({
  src: `/work/shongothon/${file}.webp`,
  alt,
  caption,
  frame: "phone",
  width: 780,
  height: 1688,
});

/** Shongothon Lite's Google Play screenshots (fictional "Test Organization"). */
const play = (file: string, alt: string, caption: string): Screen => ({
  src: `/work/shongothon/play-${file}.webp`,
  alt,
  caption,
  frame: "phone",
  width: 1080,
  height: 1920,
});

/** HomeoChamber's public landing-page screenshots (demo doctor, made-up patients). */
const hc = (file: string, alt: string, caption: string): Screen => ({
  src: `/work/homeochamber/${file}.webp`,
  alt,
  caption,
  frame: "phone",
  width: 720,
  height: 1440,
});

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "educsp",
    name: "EduCSP",
    kind: "Multi-tenant SaaS for education",
    seoTitle: "EduCSP: multi-tenant school management SaaS",
    summary:
      "Admissions, attendance, fees, exams, guardian SMS and payroll in one system for schools, madrasas and coaching centres.",
    period: todo("When EduCSP started, and if it's still in active development, e.g. '2025 to present'"),
    // From the commit history: every commit in the EduCSP repositories and Revolop Core is Bodrul's.
    role: "Sole developer: architecture, Quarkus API, Next.js admin app and the shared Revolop Core library",
    links: [{ label: "educsp.com", href: "https://educsp.com" }],
    stack: ["Java", "Quarkus", "Hibernate", "PostgreSQL", "Next.js", "TypeScript", "ElevenLabs", "Revolop Core"],
    cover: educspShot(
      "dashboard",
      "EduCSP admin dashboard with quick actions, today's attendance, classes running now and bills due",
      "Admin dashboard. Demo institution with made-up data.",
    ),
    overview:
      "EduCSP runs an educational institution end to end: student records and online admission, class and staff attendance, monthly fee billing with online payment, exams and results, SMS to guardians, payroll, accounts, and the institution's own public website. Each institution gets its own isolated tenant on its own subdomain.",
    problem:
      "A school, madrasa or coaching centre handles admissions, attendance, fees, exams and messages to guardians every working day. Kept in separate registers and tools, the same student is entered several times and the office spends its time reconciling them. The product had to serve very different kinds of institution without becoming a separate codebase for each, and adding a new institution had to be an everyday operation, not a deployment.",
    solution:
      "One codebase and one Docker image serve every institution, with one PostgreSQL database per tenant. New tenants are created from the platform admin screen while the system is running. The domain model is deliberately generic: academic sessions, levels and groups describe a school class, a coaching batch or a madrasa level alike, so there is no branching by institution type anywhere in the code. Optional modules such as payroll and funds are switched on per subscription with feature flags.",
    architecture: {
      diagram: `  <institution>.educsp.com
            │
            ▼
  Next.js admin dashboard          TypeScript, @revolop/core
            │  JWT
            ▼
  Quarkus API                      Java, com.revolop:revolop-core
            │  tenant resolver, in order:
            │   1. admin override (provisioning)
            │   2. issuer of the verified JWT
            │   3. tenant subdomain
            │   4. ?tenant=  (before login only)
            │   5. platform tenant
            ▼
  PostgreSQL   institute_<slug>    one database per institution`,
      notes: [
        "Hibernate database-per-tenant multi-tenancy, with datasources built at runtime as tenants are created.",
        "On a tenant subdomain, a token whose issuer names a different tenant is rejected with 401.",
        "Authentication, role-based access, storage, configuration and the dynamic form engine come from Revolop Core, the shared library also used by Revolop Commerce.",
      ],
    },
    challenges: [
      {
        title: "Tenancy without leaking into shared code",
        body: "Revolop Core is shared with another product, so it must not know tenants exist: no tenant_id columns and no tenant context inside it. All tenant machinery lives in EduCSP's own platform package. The shared library stays reusable, and tenancy stays a decision each product makes for itself.",
      },
      {
        title: "Adding an institution without a deployment",
        body: "Creating a tenant builds its database and datasource while the API keeps serving everyone else. No restart and no SSH session, which matters when onboarding is done by people who are not engineers.",
      },
      {
        title: "Moving to subdomains without breaking logins",
        body: "Institutions are moving from a shared domain with an institution code at login to their own subdomains. Both paths are supported at once, and the resolver order above is what lets them coexist.",
      },
      {
        title: "Voice calls to guardians, written as text",
        body: "A school types a message and ElevenLabs speaks it, or records one with the microphone. The clip is registered once with the voice-call gateway and broadcast to a list of guardians as one campaign. The length is measured on the server because it decides the price, the same text in the same voice is reused instead of paid for twice, and unanswered calls are refunded through a ledger whose references make a retried refund a no-op.",
      },
      {
        title: "One model for very different institutions",
        body: "Schools, coaching centres and madrasas organise students differently. Instead of a code path per type, a small set of generic concepts (session, level, group, class offering) is configured per institution.",
      },
    ],
    decisions: [
      {
        decision: "One database per tenant, not a tenant_id column",
        why: "Strong isolation between institutions, simple queries with no tenant filter to forget, and an institution's data can be backed up or restored on its own.",
        tradeoff: "More databases and connection pools to run, and every schema migration has to be applied to every tenant.",
      },
      {
        decision: "Build on a shared core library",
        why: "Login, permissions, storage and forms are solved once and fixed once for every product.",
        tradeoff: "The library is versioned and pinned by each product, so changes to it need deliberate releases and upgrades.",
      },
      {
        decision: "Feature flags for paid modules",
        why: "Payroll and funds ship in the same build and are enabled per subscription, with no separate editions to maintain.",
        tradeoff: "Every module must behave correctly when switched off, which has to be tested both ways.",
      },
    ],
    outcomes: [
      "In production at educsp.com, with each institution on its own subdomain",
      "Integrated with SSLCommerz for online fee payment, ZKTeco fingerprint, card and face terminals for attendance, SMS, and AI voice-call broadcasts to guardians (ElevenLabs text-to-speech)",
      todo("Usage you can verify and are happy to publish, e.g. number of institutions or students"),
    ],
    screens: [
      educspShot("students", "Student directory with IDs, classes and guardian contacts", "Students"),
      educspShot(
        "student-record",
        "A student record with attendance, latest result and outstanding fees",
        "Student record",
      ),
      educspShot("attendance", "Today's classes, each ready to take attendance", "Attendance"),
      educspShot("fees", "Bills with billed, collected and unpaid totals", "Fees"),
      educspShot("results", "Published results with merit positions, grades and GPA", "Results"),
      educspShot("permissions", "A role's permissions grouped by module", "Role permissions"),
    ],
  },
  {
    slug: "shongothon",
    name: "Shongothon",
    kind: "Organisation management platform",
    seoTitle: "Shongothon: organisation management platform",
    summary:
      "Branches, committees and members for organisations that run through a national network, on Android and the web.",
    period: todo("When Shongothon started, e.g. '2024 to present'"),
    // From the commit history: 503 of 505 commits are Bodrul's; another developer made two.
    role: "Main developer: architecture, Quarkus backend and Flutter app. Another developer made a few small contributions",
    links: [
      { label: "shongothon.com", href: "https://shongothon.com" },
      { label: "Web app", href: "https://app.shongothon.com" },
      { label: "Google Play (Lite)", href: "https://play.google.com/store/apps/details?id=com.shongothon.lite" },
    ],
    stack: ["Java", "Quarkus", "PostgreSQL", "Flutter", "ElevenLabs", "Cloudflare Workers", "GitLab CI"],
    cover: play(
      "home",
      "Home screen of a fictional organisation: its committee and division branches with member counts",
      "Home. From the Google Play listing, fictional organisation.",
    ),
    overview:
      "Shongothon gives an organisation one place for its structure: a tree of branches at configurable levels, committees at every branch, member records with their posts, and permissions that follow the hierarchy. Members reach each other through a contact directory, bulk SMS and voice calls. It runs on Android and the web from one Flutter codebase, and organisations can have their own branded app.",
    problem:
      "Membership organisations that operate through a branch network often keep each branch's records separately, on paper or in a spreadsheet a local officer maintains. There is no single place to see a branch's members, let alone the whole organisation's, and updating a member's details means finding whoever holds that branch's copy.",
    solution:
      "Every branch, committee and member lives in one system. Branches form a tree, and every record belongs to the branch that owns it. Rights are granted per action rather than by job title, and resolved against where a user sits in the tree, so authority in one branch does not reach upward into the branches above it.",
    architecture: {
      diagram: `  Flutter app             Branded WebView apps
  (Android + web)         (one per organisation)
          │                        │
          └──── app.shongothon.com ┘   Cloudflare Worker:
                       │               Flutter web + /api proxy
                       │  JWT + organisation header
                       ▼
  Quarkus API          controller → service → repository
                       permission calculation per request
                       ▼
  PostgreSQL           shared schema, rows scoped by organisation
                       branch tree via parent_branch_id`,
      notes: [
        "Users can belong to several organisations, so the token carries identity only and the organisation context travels in a request header.",
        "Reads go through an offline-first interceptor in the app: saved responses answer at once or when the network fails, and every write marks them stale, so recently seen data stays readable on a weak connection.",
        "The website and the web app are served from Cloudflare; the API and database run on a separate server deployed by GitLab CI.",
      ],
    },
    challenges: [
      {
        title: "Permissions that follow the branch tree",
        body: "What a user may do depends on where they sit relative to a branch, not only on their role. The resolver walks from the branch in question back towards the user's home branch, checking branch-specific and organisation-wide rights before allowing an action.",
      },
      {
        title: "Each organisation's own vocabulary",
        body: "Organisations name their levels, committees and posts differently. Each organisation can override any interface term, with a fallback from its own translation to the shared default to the key itself, cached per organisation and language.",
      },
      {
        title: "A branded app without a separate codebase",
        body: "Some organisations want an app under their own name and logo. A thin WebView shell is built per client from a small config file (name, application ID, colour, logo, starting branch). It opens the shared web app, so every web deploy reaches all of them at once; the shell is rebuilt only when it changes.",
      },
      {
        title: "Voice broadcasts down the branch tree",
        body: "An officer can call everyone at their branch and below with a recorded message or one written as text and spoken by ElevenLabs. Every send checks the VOICE_CALL_SEND right and re-checks each recipient against the branch tree. The sender pays from their own balance, can ring the people who did not answer once more, or add numbers to a call that is already running.",
      },
      {
        title: "Testing on real-shaped data without real side effects",
        body: "The test environment runs on a copy of the production database in a test mode: bulk SMS goes only to allow-listed numbers and voice calls are switched off, so a test cannot message real members.",
      },
    ],
    decisions: [
      {
        decision: "Shared schema scoped by organisation, not a database per tenant",
        why: "Members can belong to more than one organisation and switch between them in the app. One schema keeps that simple. EduCSP made the opposite choice because its tenants never overlap.",
        tradeoff: "Isolation is enforced in code: every query must be scoped to the organisation, so access rules need careful review and tests.",
      },
      {
        decision: "Flutter for Android and web from one codebase",
        why: "One team can ship both platforms and keep features in step.",
        tradeoff: "Flutter web is heavier on first load than a typical web app.",
      },
      {
        decision: "WebView shells for branded apps",
        why: "Each organisation gets its own app on the phone without a separate build of the whole product to maintain.",
        tradeoff: "The shell needs native bridges for things a WebView cannot do alone: sharing generated files, the back button and file pickers.",
      },
    ],
    outcomes: [
      "Live at app.shongothon.com, with Shongothon Lite on Google Play",
      "Bulk SMS and AI voice-call broadcasts (ElevenLabs text-to-speech) from any branch to the members under it",
      "Shongothon Lite sends notices, voice messages and PDF circulars to chosen branch levels and posts, shows who has seen each one, and reminds the rest by SMS",
      "Branded apps delivered to client organisations from the same codebase",
      todo("Usage you can verify and are happy to publish, e.g. organisations or members on the platform"),
    ],
    screens: [
      play(
        "notice",
        "A notice with how many members have seen it, who is coming, replies, and a button to remind the rest by SMS",
        "Notice with read status",
      ),
      play(
        "send",
        "Choosing recipients by branch level and post before sending a notice, voice message or PDF circular",
        "Choosing who receives it",
      ),
      play("notices", "Sent notices with how many recipients have seen each one", "Sent notices"),
      phone("mobile-committee", "A committee's member list with posts and contact buttons", "Committee members"),
      phone("mobile-members", "Scrolling a committee's members", "Member list"),
    ],
  },
  {
    slug: "revolop-commerce",
    name: "Revolop Commerce",
    kind: "E-commerce platform",
    seoTitle: "Revolop Commerce: e-commerce platform in Java",
    summary:
      "A storefront, merchant console and API for running an online shop, with payments, courier delivery and stock control built in.",
    // From the commit history: the repositories start in June 2026, all commits Bodrul's.
    period: "2026 to present",
    role: "Sole developer: architecture, Quarkus API, merchant console and storefront",
    links: [{ label: "techsoukdhaka.com", href: "https://techsoukdhaka.com" }],
    stack: ["Java 25", "Quarkus", "Hibernate Panache", "PostgreSQL", "Next.js", "TypeScript", "TanStack Query", "Docker", "GitLab CI"],
    cover: {
      src: "/work/revolop/merchant-dashboard-light.webp",
      alt: "Merchant dashboard with sales, profit, inventory value and orders by status",
      caption: "Merchant dashboard. Demo store with made-up data.",
      frame: "desktop",
      width: 1200,
      height: 564,
    },
    overview:
      "Revolop Commerce runs an online shop end to end: a customer storefront, a merchant console for the catalogue, orders, stock, coupons and reports, and one REST API behind both. Payments go through SSLCommerz or cash on delivery, and orders are handed to the Steadfast courier. TechSouk Dhaka runs its store on it.",
    problem:
      "A retailer moving online needs more than a product page. Products come in variants with their own price and stock, orders have to reserve stock without overselling, payment and courier companies each have their own APIs, and staff need different permissions. Most shops are one seller with one warehouse, but the system should not have to be rebuilt the day one becomes a marketplace.",
    solution:
      "One Quarkus API serves both the storefront and the merchant console. Stock is tracked per product variant and per warehouse, with on-hand, reserved and available counts. Payment providers and couriers plug in behind common interfaces. Sign-in, roles and permissions, file storage, system settings, feature flags and the dynamic form engine come from a shared core library, so the product code is only commerce.",
    architecture: {
      diagram: `  Storefront (Next.js)        Merchant console (Next.js)
  customers shop, pay,         catalogue, orders, stock,
  track orders                 coupons, reports, users
            │   JWT                    │   JWT
            └────────────┬─────────────┘
                         ▼
              Quarkus REST API (Java 25)
     catalogue · cart · orders · inventory · reports
     payments: SSLCommerz, cash on delivery
     delivery: Steadfast courier
     shared core: auth, roles, storage, settings, forms
                         │
                         ▼
              PostgreSQL, one per deployment
  Delivery: push to a deploy branch → GitLab CI → Docker`,
      notes: [
        "Entities use Panache active record. REST resources stay thin: business rules live in services, and the API speaks in request and response DTOs, never entities.",
        "Every record has an internal numeric id and a public UUID. Only the UUID leaves the API, so ids in URLs cannot be counted or guessed.",
        "Each client runs its own stack with its own database, with separate test and production tiers. Deploying is pushing to that tier's branch.",
      ],
    },
    challenges: [
      {
        title: "Stock that follows the order",
        body: "Stock is held per variant and per warehouse as on-hand, reserved and damaged, and what can be sold is on-hand minus the other two. Confirming an order reserves its units, cancelling releases them, and shipping takes them off both on-hand and reserved. Every change is written as a stock movement with its before and after values, so any count can be traced back to the orders that changed it.",
      },
      {
        title: "Products with different attributes",
        body: "A phone has storage and colour, a fire alarm panel has loop capacity. Variants carry dynamic attributes, with predefined attributes where they exist and free-form values as a fallback, so a new kind of product needs no schema change.",
      },
      {
        title: "Moving to a shared core without breaking a live store",
        body: "Roles, permissions, settings and storage were moved out of the product into the shared core library while a store was live on it. Two migration bugs only appeared when the API booted against a database that already held the old role rows. An empty test database would never have shown them.",
      },
    ],
    decisions: [
      {
        decision: "One seller and one warehouse by default",
        why: "Most shops have exactly one of each. Asking them to choose from a dropdown with one option is a question they can't answer, and suggests a setup they don't have. Both are created automatically, and the choice stays hidden.",
        tradeoff: "Marketplace mode is a deliberate setting, not something that appears by itself, and every new screen that touches vendors or warehouses has to follow the same rule.",
      },
      {
        decision: "Permission checks, not role checks, in the API",
        why: "Endpoints ask for a permission such as managing orders, not for a role name. A merchant can create a role for a packer or an accountant without a code change.",
        tradeoff: "Permissions have to be seeded and kept in step with the code, and a missing grant shows up as a 403 rather than a compile error.",
      },
      {
        decision: "Inventory reacts to order events instead of being called by the order code",
        why: "Orders publish events such as confirmed, cancelled and shipped. Inventory listens and updates stock after the order is saved, so the order code knows nothing about warehouses.",
        tradeoff: "Stock is updated in its own transaction after the order commits. If a reservation fails, the order is already confirmed, and the failure has to be noticed and handled separately.",
      },
      {
        decision: "A database per client instead of one shared database",
        why: "Each store's data, backups and upgrades are independent, and one client's load or mistake cannot reach another.",
        tradeoff: "More databases to run and migrate as the number of clients grows.",
      },
    ],
    outcomes: [
      "Live in production at techsoukdhaka.com, with a separate test environment for every change",
      "Catalogue, variants, cart, orders, inventory, payments, shipping, reports, roles and feature flags are in production",
      todo("Figures you're happy to publish, e.g. number of stores or orders processed"),
    ],
    screens: [
      {
      src: "/work/revolop/storefront-home-light.webp",
      alt: "Storefront home page as a customer sees it",
      caption: "Storefront home",
      frame: "desktop",
      width: 1200,
      height: 564,
    },
      {
      src: "/work/revolop/product-page-light.webp",
      alt: "Product page with variant choice, price, discount and delivery timeline",
      caption: "Product page with variants",
      frame: "desktop",
      width: 1200,
      height: 564,
    },
      {
      src: "/work/revolop/orders-light.webp",
      alt: "Orders list with status and totals",
      caption: "Orders",
      frame: "desktop",
      width: 1200,
      height: 564,
    },
      {
      src: "/work/revolop/inventory-light.webp",
      alt: "Stock levels across products",
      caption: "Inventory",
      frame: "desktop",
      width: 1200,
      height: 564,
    },
    ],
  },
  {
    slug: "homeochamber",
    name: "HomeoChamber",
    kind: "Practice management SaaS for doctors",
    seoTitle: "HomeoChamber: software for homeopathic doctors",
    stage: "Early stage: live, no users yet",
    summary:
      "Patients, consultations, prescriptions and follow-up reminders for individual homeopathic doctors, in Bangla and English.",
    // From the commit history: the repository starts on 1 December 2026, every commit Bodrul's.
    period: "December 2026 to present",
    role: "Sole developer: architecture, Quarkus API, Next.js web app and deployment",
    links: [{ label: "homeo.revolop.com", href: "https://homeo.revolop.com" }],
    stack: ["Java 25", "Quarkus", "Hibernate Panache", "PostgreSQL", "Flyway", "Next.js", "TypeScript", "TanStack Query", "ElevenLabs", "Docker", "GitLab CI"],
    cover: hc("dash", "Today screen in Bangla, with a box to start the next patient's prescription", "Today. Demo doctor with made-up patients."),
    overview:
      "HomeoChamber is a self-service SaaS for a homeopathic doctor's chamber: patient records, consultations, a prescription builder, print designs for the doctor's own pad, and follow-up reminders by SMS and voice call. A doctor signs up, gets a 14-day trial and subscribes online. It is record-keeping software: the doctor makes every clinical decision.",
    problem:
      "Every doctor is a separate customer whose patient records must never be visible to another doctor. A prescription, once issued, has to stay exactly as it was handed to the patient. And a doctor must be able to sign up, pay and top up a reminder balance without anyone setting the account up by hand, with money credited exactly once.",
    solution:
      "One PostgreSQL database holds every doctor's data, and isolation is enforced in three independent layers: Hibernate, the database's own row-level security, and composite foreign keys. Issued prescriptions are stored as hashed versions that database triggers refuse to change. Payments go through Revolop Billing, and a balance changes only through an append-only ledger.",
    architecture: {
      diagram: `  Next.js web app          homeo.revolop.com
  (Bangla and English)     Traefik: /api to the API, the rest to the web app
          │  JWT
          ▼
  Quarkus API              Java 25, revolop-core: auth, RBAC, storage, SMS
                           tenant taken from the verified token only
                           Hibernate @TenantId filter          (layer 1)
          │  tenant set on the database connection
          ▼
  PostgreSQL               one database, tenant_id on every clinical table
                           FORCE row-level security            (layer 2)
                           foreign keys on (tenant_id, id)     (layer 3)
                           triggers keep issued prescriptions unchanged
          ▲
  Revolop Billing          SSLCommerz checkout, signed webhooks
                           subscriptions and reminder top-ups`,
      notes: [
        "The tenant is resolved on the server from the verified token, never from anything the browser sends. With no tenant set, the database returns no rows.",
        "Schema changes are Flyway migrations, including the repertory data, which a Java migration loads from compressed files.",
        "Sign-in, roles and permissions, storage and SMS come from the shared Revolop Core library, which knows nothing about tenants.",
        "Pushing a protected deploy branch builds the API and the web app in GitLab CI and deploys both with Docker Compose.",
      ],
    },
    challenges: [
      {
        title: "Isolation that does not depend on remembering a filter",
        body: "Every clinical table carries tenant_id. Hibernate adds the tenant filter to queries, the application's database role is subject to forced row-level security, and composite foreign keys stop a row from pointing at another tenant's row. Tests check isolation through the API and with raw SQL.",
      },
      {
        title: "A prescription that cannot change once issued",
        body: "A draft autosaves with conflict detection. Finalizing writes a version with a SHA-256 hash of its content. Amending or voiding needs a reason, and database triggers block updates and deletes on issued versions, even from raw SQL.",
      },
      {
        title: "Money credited exactly once",
        body: "Top-ups are paid on Revolop Billing's SSLCommerz page. The balance is credited when Billing confirms, by signed webhook, on the browser's return (the status is read from Billing, not from the URL) or by a periodic check, but only once per order and only for the amount ordered.",
      },
      {
        title: "Reminder calls that stay cheap",
        body: "Each patient's SMS is personal. The voice call plays one general message per doctor, generated by ElevenLabs text-to-speech once per wording and language and reused for every call, so the cost does not grow with each patient. Unanswered calls are refunded.",
      },
    ],
    decisions: [
      {
        decision: "A shared database with row-level security, not a database per tenant",
        why: "Each tenant is one doctor, with a small amount of data. One database is easier to manage and back up than one per doctor.",
        tradeoff: "Isolation depends on the tenant being set correctly on every connection, which is why it is enforced in three layers and tested at the SQL level. EduCSP made the opposite choice for larger, separate institutions.",
      },
      {
        decision: "An expired subscription becomes read-only",
        why: "A doctor's patient records must stay reachable whatever happens to the payment.",
        tradeoff: "Every request that changes data checks the subscription state and is refused with 402 when it has ended.",
      },
      {
        decision: "Record-keeping, not clinical advice",
        why: "The doctor makes every clinical decision. The one aid is a repertory panel that lists remedies for the complaints, which the doctor reads and chooses from.",
        tradeoff: "Features stop short of suggesting a diagnosis, potency or dose.",
      },
    ],
    outcomes: [
      "Live at homeo.revolop.com since December 2026, in Bangla and English. Early stage: no doctors use it yet",
      "185 automated API tests, including tenant isolation at the API and raw SQL level, prescriptions, billing and reminders",
      "A searchable repertory (Repertorium Publicum, 74,662 rubrics) and Boericke's materia medica, loaded by database migrations",
    ],
    screens: [
      hc("history", "A patient's history grouped by visit, with the prescription from each", "Patient history"),
      hc("dose", "A medicine line with dose shortcuts drawn from how this doctor wrote it before", "Prescription builder"),
      hc("ranked", "Repertory results: remedies ranked by rubrics covered and score", "Repertory"),
      hc("fu-dialog", "Follow-up reminder dialog with the SMS, the call message and the estimated cost", "Follow-up reminders"),
      {
        src: "/work/homeochamber/paper.webp",
        alt: "A printed prescription on the doctor's letterhead, in Bangla",
        caption: "Printed prescription",
        frame: "tablet",
        width: 720,
        height: 1018,
      },
    ],
  },
];

export function caseStudyBySlug(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

/** Smaller pieces of work, shown as a list rather than a case study. */
export const otherWork = [
  {
    name: "AbabilNG",
    context: "Millennium Information Solution",
    body: "Backend services, REST APIs and data access for a large-scale Islamic core banking platform built on Java microservices.",
    href: "https://mislbd.com/ababil/",
  },
  {
    name: "SWIFT middleware integration",
    context: "Millennium Information Solution",
    body: "Validation, parsing and transformation of SWIFT financial messages between middleware and the core banking system, including work on processing performance.",
    href: null as string | null,
  },
  {
    name: "Shikkhon",
    context: "Android app",
    body: "An educational reading app with more than 10,000 downloads and a 4.9-star rating on Google Play.",
    href: "https://play.google.com/store/apps/details?id=bodrulamin.shikkhon",
  },
] as const;
