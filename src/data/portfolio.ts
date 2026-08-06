export type ProjectTier = 1 | 2 | 3;

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  role: string;
  status: string;
  date: string;
  location?: string;
  url?: string;
  tier: ProjectTier;
  featured: boolean;
  summary: string;
  argument: string;
  technologies: readonly string[];
  caseStudy?: {
    intro: string;
    problem: readonly string[];
    constraint: readonly string[];
    decision: readonly string[];
    outcome: readonly string[];
    decisionQuote: string;
    diagram: "quotation" | "agent" | "migration";
  };
};

export const profile = {
  name: "Sebastian Chicaiza",
  title:
    "AI-First Software Engineer — Backend, Automation, Integrations & LLM Systems",
  location: "Quito, Ecuador",
  timezone: "UTC-5",
  email: "sebastian.erazo275@gmail.com",
  linkedin: "https://www.linkedin.com/in/sebastian-chicaiza",
  github: "https://github.com/SebasChicaiza",
  availability:
    "Open to full-time backend and AI engineering roles — remote across the Americas, or relocating.",
  authorization:
    "Ecuadorian work authorization; sponsorship required outside Ecuador.",
  languages: ["Spanish — native", "English — CEFR C2, Cambridge CAE Grade A"],
} as const;

export const projects: readonly Project[] = [
  {
    slug: "nurburg-imports",
    title: "Nurburg Imports",
    kicker: "Quotation integrity",
    role: "Software & AI Engineer — independent studio / client delivery",
    status: "Delivered",
    date: "Aug 2026",
    location: "Quito, Ecuador",
    url: "https://nurburgimports.com/",
    tier: 1,
    featured: true,
    summary:
      "An automotive parts e-commerce and quotation platform where every quote has to preserve the right customer, vehicle, garage, organization, and pricing context.",
    argument:
      "A quote should still mean the same thing months later, even if the pricing rules have changed.",
    technologies: [
      "Next.js",
      "React",
      "REST APIs",
      "OpenAPI",
      "Relational modelling",
    ],
    caseStudy: {
      intro:
        "The storefront was only the visible part. The harder system sat behind each quotation: customers, vehicles, garages, organizations, collaborators, pricing profiles, statuses, and rules that would keep changing after a quote was issued.",
      problem: [
        "Nurburg Imports needed an automotive parts e-commerce and quotation platform for its business in Quito. A quotation could only be correct if it resolved to the right customer, vehicle, garage, organization, pricing configuration, and collaborators.",
        "The admin dashboard had to bring the whole operation together: products, customers, quotations, quoted products, pricing rules, users, roles, permissions, and settings. Pending and disabled memberships also needed to remain visible to administrators.",
      ],
      constraint: [
        "Pricing rules do not stop changing when a quote is created. If an old quotation were recalculated with today's rules, the system would quietly rewrite the commercial record. Finalized quotes also had to be protected from later edits.",
        "Access control had a similar trap. Platform role, organization role, membership status, and effective permissions sound related, but they answer different questions. Treating them as one role would make the edge cases harder to explain and audit.",
      ],
      decision: [
        "I structured the backend as Controller → Service → Mapper → Repository → DTO, with OpenAPI documentation, centralized exception handling, validation, and one consistent API response contract.",
        "The important choice was to preserve the calculation with the quotation. Later pricing changes cannot rewrite it, and a finalized quote becomes immutable. I also kept the four authorization layers separate, with permission versioning, session expiry, an authenticated /api/me endpoint, and admin_audit_events for sensitive actions.",
        "The safeguards cover the uncomfortable admin cases too: you cannot lock yourself out, remove the last administrator, or make pending and disabled memberships disappear from view.",
      ],
      outcome: [
        "I delivered the platform in August 2026, including a React/Next.js admin dashboard for the commercial and access-control workflows.",
        "Historical quotations keep the calculation they were issued with. Sensitive administrative actions are protected by explicit rules and recorded in an audit trail.",
      ],
      decisionQuote:
        "Once a quote is final, the calculation belongs to the quote—not to whatever the pricing rules become later.",
      diagram: "quotation",
    },
  },
  {
    slug: "nexi",
    title: "Nexi",
    kicker: "Proof before action",
    role: "Software & AI Engineer — independent studio",
    status: "Built · In development",
    date: "2025–present",
    url: "https://nexalforge.com/en/nexi/spas-salons",
    tier: 2,
    featured: true,
    summary:
      "A multi-tenant AI front desk for salons and spas, with strict boundaries around bookings, confirmations, tenant data, and the moment a human needs to take over.",
    argument:
      "A chatbot can write the wrong sentence. An agent can take the wrong action. Nexi is designed around that difference.",
    technologies: [
      "LangGraph",
      "LangChain",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    caseStudy: {
      intro:
        "Nexi started with a reliability question: how do you stop an agent from turning a confident answer into a false real-world confirmation? In appointment conversations, saying “booked” has to mean the booking actually happened.",
      problem: [
        "The agent is designed to handle FAQs, qualify leads, recommend services, discuss appointments, follow up, and hand conversations to a person across WhatsApp, Instagram, and Messenger.",
        "It also has to serve different tenants and verticals without becoming a separate codebase for each one. Configuration flows from platform defaults to vertical presets and, finally, tenant-specific choices.",
      ],
      constraint: [
        "A missing provider, service, or location cannot be filled with a plausible guess. Booking calls may be retried. Conversations arrive incomplete. Tenant tokens and telemetry also need to be handled carefully.",
        "A prompt cannot enforce all of that. The system needs hard boundaries around tools and appointment actions, and it needs a clean route to a human when the agent should stop acting on its own.",
      ],
      decision: [
        "The loop is plan → govern → execute → reflect → respond. Governance runs before an external action. After execution, a proof gate decides whether the agent has enough evidence to confirm anything to the user.",
        "Booking operations are idempotent, and missing information is represented explicitly so the conversation can continue without guessing. Tool boundaries, appointment controls, human handoff, privacy-conscious logs, and securely stored tenant tokens are part of the system—not instructions left inside a prompt.",
        "I migrated components to LangGraph and ran shadow comparisons against the previous path. Spanish language detection is included as well.",
      ],
      outcome: [
        "Nexi is built and still in development. Its central rule is already clear: confidence is not proof, especially when the agent is talking about an external action.",
        "I have researched or planned integrations for Boulevard, Mindbody/Booker, Meevo, Phorest, Square Appointments, Vagaro, Fresha, and GlossGenius. They remain research and planning targets; they are not released or operational.",
      ],
      decisionQuote:
        "The agent does not get to say “booked” because it sounds likely. The tool result has to prove it.",
      diagram: "agent",
    },
  },
  {
    slug: "astrowest-migration",
    title: "Astrowest cloud migration",
    kicker: "Continuity under pressure",
    role: "Freelance Software Engineer",
    status: "Delivered",
    date: "Sep 2025–Jun 2026",
    location: "New York City · Remote",
    url: "https://astrowest.com/",
    tier: 1,
    featured: true,
    summary:
      "A live e-commerce move from DigitalOcean to Google Cloud: roughly 900 products, thousands of images, customer-facing pages, and transactional data, migrated with zero data loss.",
    argument:
      "The hard part was not starting a new server. It was moving a working store without breaking the business around it.",
    technologies: [
      "Google Cloud",
      "DigitalOcean",
      "WordPress",
      "WooCommerce",
      "TypeScript",
      "Linux",
    ],
    caseStudy: {
      intro:
        "There was no clean pause button for this migration. The store was already operating, so every infrastructure decision had to protect the business and its data while problems surfaced in real time.",
      problem: [
        "Astrowest needed to move its production WordPress/WooCommerce store from DigitalOcean to Google Cloud. It held roughly 900 products, thousands of images, customer-facing pages, and transactional data.",
        "The wider engagement included a TypeScript workflow to keep WooCommerce and Wayfair inventory and catalogue data in sync, plus a staging server for PageSpeed-driven testing before production changes went out.",
      ],
      constraint: [
        "The store was serving customers. Data loss was not an acceptable trade-off, and the work could not be treated like a clean deployment. Problems crossed the server, WordPress, plugins, and custom scripts.",
        "The concentrated migration took roughly one week. I had to diagnose and resolve each issue where it appeared instead of hiding it behind a long rewrite.",
      ],
      decision: [
        "I treated files, server configuration, images, customer-facing pages, and transactional data as one continuity boundary. A reachable virtual machine was not enough; the store had to arrive intact.",
        "I kept performance experiments on a staging server until they were ready for rollout. The WooCommerce and Wayfair catalogue sync stayed in its own TypeScript workflow instead of becoming another moving part inside the migration.",
      ],
      outcome: [
        "The production environment moved from DigitalOcean to Google Cloud with zero data loss.",
        "The client also had a staging path for performance experiments and an inventory/catalogue sync workflow that reduced manual catalogue maintenance.",
      ],
      decisionQuote:
        "A new server coming online was not the finish line. The store and its data had to arrive intact.",
      diagram: "migration",
    },
  },
  {
    slug: "sonora-red",
    title: "Sonora Red",
    kicker: "Secure creative marketplace",
    role: "Software Engineer",
    status: "Completed",
    date: "Jun 2026",
    url: "https://sonorared.com",
    tier: 1,
    featured: false,
    summary:
      "A marketplace connecting musicians with film and television production companies across Ibero-America, with separate onboarding and controlled review of submitted media.",
    argument:
      "Object storage, signed access-controlled downloads, administrative review, and auditability protect submitted creative material.",
    technologies: ["Object storage", "Signed downloads", "Access control"],
  },
  {
    slug: "planeiro",
    title: "Planeiro",
    kicker: "Rules before recommendations",
    role: "Backend & AI Systems Engineer — co-founded with a small team",
    status: "Built · In development",
    date: "Feb 2026–present",
    tier: 2,
    featured: false,
    summary:
      "An AI travel and activity discovery platform for Latin America. I own the backend and AI architecture alongside the founding team.",
    argument:
      "Java enforces business rules, PostgreSQL remains the source of truth, and Python/LangGraph ranks and explains only Java-vetted shortlists—with deterministic fallback.",
    technologies: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Python",
      "LangGraph",
      "Redis",
      "Stripe",
    ],
  },
  {
    slug: "ticketya",
    title: "Ticketya",
    kicker: "Business rules made explicit",
    role: "Degree thesis",
    status: "Completed · Defended",
    date: "Jul 2026",
    tier: 1,
    featured: false,
    summary:
      "My degree thesis: a mass-event platform with capacity rules, five-minute reservation holds, gated publication, unique QR tickets, and explicit status machines.",
    argument:
      "The implementation is paired with functional requirements, acceptance criteria, data models, layered architecture, and a documented security rationale.",
    technologies: [
      "Next.js",
      "Spring Boot",
      "Java/JPA",
      "PostgreSQL",
      "JWT",
    ],
  },
  {
    slug: "ecuacopia-automation",
    title: "Enterprise automation",
    kicker: "Automation inside existing systems",
    role: "Solutions Intern & L1 Support Lead",
    status: "Delivered",
    date: "Jan–May 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "Python automation integrated with internal client systems recovered approximately 40 hours of team effort. I also designed an internal licensing platform with SoftExpert and SOAP APIs.",
    argument:
      "The work sat inside enterprise workflows spanning ScannerVision, DocuClass, internal systems, licensing, and L1 support.",
    technologies: ["Python", "SOAP", "SoftExpert", "Enterprise workflows"],
  },
  {
    slug: "pucemprende",
    title: "PUCEmprende",
    kicker: "Coordinated delivery",
    role: "Front-end Lead",
    status: "Completed",
    date: "May–Jul 2025",
    tier: 1,
    featured: false,
    summary:
      "I led the responsive Vue 3 implementation and UX flows while coordinating a five-person team working with Laravel APIs, JWT authentication, and CI/CD.",
    argument:
      "Front-end leadership included the implementation and the coordination required to keep a shared delivery moving.",
    technologies: ["Vue 3", "Bootstrap", "Laravel", "REST APIs", "JWT"],
  },
  {
    slug: "sirma",
    title: "SIRMA",
    kicker: "Systems for constrained contexts",
    role: "Architecture & development lead",
    status: "Completed",
    date: "Mar–Jul 2025",
    tier: 1,
    featured: false,
    summary:
      "An integrated medical records system for rural and underserved deployment, designed to digitize records and reduce transcription errors.",
    argument:
      "The system used Vue 3, NestJS, and MySQL, with Gemini-based analysis experiments kept distinct from the dependable records workflow.",
    technologies: ["Vue 3", "NestJS", "MySQL", "Gemini experiments"],
  },
  {
    slug: "paws-and-tails",
    title: "Paws & Tails",
    kicker: "Web and mobile commerce",
    role: "University project",
    status: "Completed",
    date: "May 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "A university e-commerce project across web and mobile, with a product catalogue, backend services, caching, load testing, and an Azure deployment.",
    argument:
      "One commerce domain was expressed across Vue, C#/.NET, and Flutter clients without publishing unverified performance claims.",
    technologies: ["Vue", "C#/.NET", "Flutter", "Azure", "Caching"],
  },
] as const;

export const featuredProjects = projects.filter((project) => project.featured);
export const additionalProjects = projects.filter((project) => !project.featured);

export const skillGroups = [
  {
    title: "Backend & APIs",
    items: [
      "Python",
      "TypeScript / Node.js",
      "Java / Spring Boot",
      "NestJS",
      "Laravel",
      "REST APIs",
      "JWT / OAuth2",
      "SOAP",
      "Webhooks",
      "JPA",
      "Prisma",
    ],
  },
  {
    title: "AI / LLM systems",
    items: [
      "LangGraph",
      "LangChain",
      "Agent workflows",
      "Tool orchestration",
      "RAG",
      "Prompt design",
      "Evaluation-driven development",
      "Agent governance",
      "Context engineering",
    ],
  },
  {
    title: "Data & infrastructure",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Docker",
      "Google Cloud",
      "AWS",
      "Azure",
      "DigitalOcean",
      "Linux",
      "Nginx",
      "Apache",
      "UFW",
      "CI/CD",
    ],
  },
  {
    title: "Frontend & automation",
    items: [
      "Next.js",
      "React",
      "Vue 3",
      "Flutter",
      "Tailwind CSS",
      "Figma",
      "n8n",
      "Python scripting",
      "API integration",
    ],
  },
] as const;

export const education = [
  {
    credential: "B.S. Information Systems Engineering",
    institution: "Pontificia Universidad Católica del Ecuador",
    date: "Graduated Jul 2026",
  },
  {
    credential: "Cybersecurity Diploma",
    institution: "Toronto School of Management",
    date: "Sep 2021–Aug 2022",
  },
] as const;

export const certifications = [
  {
    name: "AWS Academy badges",
    detail:
      "ML for NLP, Data Engineering, ML Foundations, Cloud Foundations",
    date: "Issued Jun 2026",
    status: "Completed",
  },
  {
    name: "Cambridge English: Advanced",
    detail: "Grade A · CEFR C2",
    date: "Jan 2026",
    status: "Completed",
  },
  {
    name: "CompTIA Security+",
    detail: "Certification preparation",
    date: "In progress",
    status: "In progress",
  },
  {
    name: "Google Cloud Associate Cloud Engineer",
    detail: "Certification preparation",
    date: "In progress",
    status: "In progress",
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
