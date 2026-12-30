export type DiagramType =
  | "quotation"
  | "agent"
  | "migration"
  | "marketplace"
  | "operations";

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
    diagram: DiagramType;
  };
};

export const profile = {
  name: "Sebastian Chicaiza",
  title:
    "Software Engineer | Backend, Automation, Integrations & AI Systems",
  location: "Quito, Ecuador",
  timezone: "UTC-5",
  email: "sebastian.erazo275@gmail.com",
  linkedin: "https://www.linkedin.com/in/sebastian-chicaiza",
  github: "https://github.com/SebasChicaiza",
  availability:
    "I’m open to backend and AI roles or freelance projects, remote or in Quito.",
  authorization:
    "I have work authorization in Ecuador; sponsorship is required outside Ecuador.",
  languages: ["Spanish (native)", "English (CEFR C2, Cambridge CAE Grade A)"],
} as const;

export const projects: readonly Project[] = [
  {
    slug: "mundo-textil",
    title: "Mundo Textil",
    kicker: "Internal operations platform",
    role: "Technical project lead & software engineer",
    status: "In production",
    date: "Sep 2026–present",
    location: "Quito, Ecuador",
    tier: 1,
    featured: true,
    summary:
      "An internal app that connects sales, approvals, collections, inventory, and purchasing to the company’s ERP. We took it from our first lines of code to production in roughly seven weeks, and people across the company use it today.",
    argument:
      "If a salesperson loses signal mid-order, the app saves the draft and syncs it once to the ERP when they reconnect.",
    technologies: [
      "ERP integration",
      "AWS",
      "Offline-first",
      "Automated testing",
      "Web Push",
    ],
    caseStudy: {
      intro:
        "Before writing code, I sat down with sales, finance, operations, and management to see how work actually moved between them. That turned into mockups, then into the app they use today.",
      problem: [
        "A single order passes through several teams. Someone takes it, someone approves the credit or price, someone collects payment, and someone checks inventory. We needed one app where each team gets the screen built for its part of the job.",
        "Altogether, the app handles sales orders and pre-sales, approvals, collections, inventory, purchasing, imports, and supplier-invoice reconciliation.",
      ],
      constraint: [
        "Sales reps take orders on tablets, and they can lose their connection halfway through one. If the app retries a failed upload, you have to be sure the retry won’t create a duplicate order in the company’s books.",
        "The ERP was already running the business, so our writes had to land cleanly without disrupting daily work. We also had roughly seven weeks and a very small team.",
      ],
      decision: [
        "Orders work offline first. Reps save drafts on their tablets into a send queue, and every delivery to the ERP is idempotent, so retries can’t create duplicates.",
        "Before anyone relied on it, I ran the new flow side by side against the manual process to catch discrepancies. Then we ran a four-day pilot with real users and folded their feedback into the launch.",
        "I led one engineer and AI coding agents while designing and writing code alongside them. Keeping that speed safe meant leaning on automated tests, coverage floors, and written architecture decisions.",
      ],
      outcome: [
        "The app is in production, used across the company, and writing directly to the live ERP.",
        "By late October 2026, the project had passed 4,800 automated tests, with all 114 end-to-end checks passing. Those numbers belong to the whole project, shared across the team and its tooling.",
      ],
      decisionQuote:
        "Even if the tablet goes offline, the order still reaches the ERP once.",
      diagram: "operations",
    },
  },
  {
    slug: "planeiro",
    title: "Planeiro",
    kicker: "AI-assisted travel marketplace",
    role: "Co-founder · Backend & AI lead",
    status: "Live",
    date: "Feb 2026–present",
    location: "Remote",
    url: "https://planeiro.com/",
    tier: 1,
    featured: true,
    summary:
      "A travel platform where you describe your trip, compare real activities, and book them. It’s live with 4,500+ activities, and I lead the backend and AI architecture alongside the founding team.",
    argument:
      "The AI helps you find activities, and the backend checks every price, slot, and payment before you book.",
    technologies: [
      "Java 21 / Spring Boot",
      "Python / LangGraph",
      "PostgreSQL",
      "Stripe",
      "Redis",
      "Docker",
    ],
    caseStudy: {
      intro:
        "Chatting about a trip is fun, right until the chat gets a price or date wrong and someone’s card gets charged. I designed the backend to stop exactly that.",
      problem: [
        "Say someone writes, “I’ve got a free weekend in Quito with my parents, and my dad has bad knees.” The app needs to understand what fits that family, pull real options from the catalogue, and explain why they make sense.",
        "Underneath that chat sits a full marketplace: catalogue, prices by option and date, quotes, checkout, bookings, cancellations, refunds, and supplier integrations.",
      ],
      constraint: [
        "Language models make things up. Here, an invented price, schedule, or accessibility detail can cost someone money or send them somewhere they can’t actually go.",
        "Payments and supplier confirmations also live in separate systems, so we had to make sure nobody gets charged for a spot a supplier didn’t confirm.",
      ],
      decision: [
        "I split the system in two. Java and Spring Boot own prices, availability, rules, and payments, with PostgreSQL as the source of truth. A separate Python and LangGraph service reads what the traveller asked for, then ranks and explains real activities from the catalogue.",
        "Every AI answer goes through backend validation against the catalogue before the user sees it. If the AI service goes down, a deterministic fallback keeps the platform usable.",
        "Checkout follows a simple sequence: hold the payment on Stripe, confirm the spot with the supplier, and only capture the charge once they say yes.",
      ],
      outcome: [
        "Planeiro is live at planeiro.com with more than 4,500 published activities, and real payments opened in December 2026.",
        "It’s still early, so I’m not putting usage or revenue numbers here. You can open the site and try planning a day yourself.",
      ],
      decisionQuote:
        "The AI suggests from the catalogue, and you only pay once the supplier confirms.",
      diagram: "marketplace",
    },
  },
  {
    slug: "nurburg-imports",
    title: "Nurburg Imports",
    kicker: "Parts store & quote system",
    role: "Software & AI engineer, client delivery",
    status: "Delivered",
    date: "Aug 2026",
    location: "Quito, Ecuador",
    url: "https://nurburgimports.com/",
    tier: 1,
    featured: true,
    summary:
      "An online store and quotation system for an auto parts business in Quito. Every quote locks in the right customer, vehicle, garage, organization, and pricing rules.",
    argument:
      "Even after pricing rules change, old quotes keep the exact numbers the customer was given.",
    technologies: [
      "Next.js",
      "React",
      "REST APIs",
      "OpenAPI",
      "Relational modelling",
    ],
    caseStudy: {
      intro:
        "Behind the storefront is a complicated quoting workflow. Every price depends on the customer, their vehicle, the garage, their organization, and pricing rules that keep changing over time.",
      problem: [
        "Nurburg Imports needed an e-commerce store and quoting platform for its auto parts business in Quito. A quote is only accurate if it links the right part, customer, vehicle, garage, organization, collaborators, and pricing profile.",
        "They also needed an admin dashboard to run day-to-day operations: products, customers, quotes, quoted items, pricing rules, users, roles, permissions, and settings. Admins also needed to see pending and disabled accounts instead of having them disappear.",
      ],
      constraint: [
        "Pricing rules keep shifting after a quote goes out. If the app recalculated old quotes on the fly, it would quietly rewrite sales history. Finalized quotes also had to stay locked against edits.",
        "Permissions had a similar catch. Platform role, organization role, membership status, and effective permissions each mean something different. Merging them into one flat role would have made access bugs hard to trace or audit.",
      ],
      decision: [
        "I structured the backend in clean layers (Controller → Service → Mapper → Repository → DTO) with OpenAPI docs, centralized error handling, input validation, and a single API response format.",
        "Each quote stores its own calculation snapshot, so later pricing changes can’t alter it, and finalized quotes are immutable. I kept the four authorization layers separate, backed by permission versioning, session expiry, an authenticated /api/me endpoint, and an admin_audit_events log for sensitive actions.",
        "I also built in guards for the messy admin edge cases: you can’t lock yourself out, you can’t delete the last admin, and pending or disabled memberships stay visible in the dashboard.",
      ],
      outcome: [
        "I delivered the platform in August 2026 along with the React and Next.js admin dashboard for quoting and access control.",
        "Older quotes keep the exact math they were issued with, and every sensitive admin action follows explicit rules and leaves an audit trail.",
      ],
      decisionQuote:
        "Save the calculation with the quote, and lock it once it’s final.",
      diagram: "quotation",
    },
  },
  {
    slug: "nexi",
    title: "Nexi",
    kicker: "AI front desk for salons & spas",
    role: "Software & AI engineer, independent studio",
    status: "Built · Not launched",
    date: "2025–2026",
    url: "https://nexalforge.com/en/nexi/spas-salons",
    tier: 2,
    featured: true,
    summary:
      "An AI receptionist built to serve multiple salons and spas across WhatsApp, Instagram, and Messenger, with strict rules around bookings, each business’s data, and human handoff.",
    argument:
      "The agent can only tell a client their appointment is booked after the booking tool returns proof it went through.",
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
        "I built Nexi around one practical worry: an AI receptionist sounds confident even when a booking failed. If it tells a salon client “you’re booked,” that appointment has to actually exist.",
      problem: [
        "The agent answers FAQs, qualifies leads, recommends services, helps book appointments, follows up, and hands conversations to staff across WhatsApp, Instagram, and Messenger.",
        "It also runs for multiple businesses out of one codebase. Settings cascade from platform defaults to industry presets, then down to each salon or spa’s own rules.",
      ],
      constraint: [
        "Clients leave details out all the time. If the stylist, service, or branch is missing, the agent has to ask instead of guessing. Booking calls also get retried, and every business’s tokens and logs have to stay isolated.",
        "Prompt instructions alone won’t hold those lines reliably. The backend needs hard rules around every tool call and a clean way to hand the chat to a human when the agent runs out of certainty.",
      ],
      decision: [
        "Every turn runs through a five-step loop: plan, govern, execute, reflect, respond. Checks run before any external call, and a proof gate verifies the tool output before the agent can confirm a booking.",
        "Booking calls are idempotent, and missing fields stay explicitly blank so the chat keeps going without guesswork. Tool limits, human handoff, privacy-conscious logs, and securely stored tenant tokens all live in code.",
        "I moved core pieces over to LangGraph and ran shadow comparisons against the older path to check behavior before switching. It also detects Spanish automatically.",
      ],
      outcome: [
        "Nexi is built, though it hasn’t launched commercially yet. The core architecture is in place: the agent stays quiet about a booking until a tool proves it succeeded.",
        "I researched or planned integrations for Boulevard, Mindbody/Booker, Meevo, Phorest, Square Appointments, Vagaro, Fresha, and GlossGenius. Those are still planning targets, not live integrations.",
      ],
      decisionQuote:
        "An AI receptionist can only say “you’re booked” once the tool proves it.",
      diagram: "agent",
    },
  },
  {
    slug: "astrowest-migration",
    title: "Astrowest cloud migration",
    kicker: "Live e-commerce migration",
    role: "Freelance software engineer",
    status: "Delivered",
    date: "Sep 2025–Jun 2026",
    location: "New York City · Remote",
    url: "https://astrowest.com/",
    tier: 1,
    featured: true,
    summary:
      "Moved a live online store from DigitalOcean to Google Cloud: about 900 products, thousands of images, customer pages, and transaction data, all transferred with zero data loss.",
    argument:
      "Moving a live store means keeping products, images, and transaction data intact while fixing issues as they pop up.",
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
        "Moving a store that already has customers is a lot less forgiving than launching a new one. Astrowest was up and running, so I had to protect its data while fixing problems as they came up.",
      problem: [
        "Astrowest needed to move its live WordPress and WooCommerce store from DigitalOcean to Google Cloud. That meant roughly 900 products, thousands of images, customer-facing pages, and transactional data.",
        "As part of the same contract, I built a TypeScript workflow to keep WooCommerce and Wayfair inventory synced, and set up a staging server to test PageSpeed improvements before touching production.",
      ],
      constraint: [
        "Customers were actively using the store, so losing data was off the table. Issues cut across the server setup, WordPress, plugins, and custom scripts.",
        "The core migration happened over roughly one intense week. Whatever broke, I had to diagnose and fix it on the spot.",
      ],
      decision: [
        "I treated the files, server config, images, store pages, and transactional data as one package so nothing got left behind during cutover.",
        "Performance tweaks stayed on the staging server until they proved out. I also kept the WooCommerce-to-Wayfair sync in its own TypeScript workflow so it wouldn’t tangle with the server move.",
      ],
      outcome: [
        "The store moved cleanly from DigitalOcean to Google Cloud with zero data loss.",
        "Astrowest also ended up with a staging environment for speed work and an automated inventory sync that cut down manual catalogue updates.",
      ],
      decisionQuote:
        "Every product, image, and transaction had to land on Google Cloud intact.",
      diagram: "migration",
    },
  },
  {
    slug: "sonora-red",
    title: "Sonora Red",
    kicker: "Music & film marketplace",
    role: "Software engineer",
    status: "Completed",
    date: "Jun 2026",
    url: "https://sonorared.com",
    tier: 1,
    featured: false,
    summary:
      "A platform connecting musicians with film and TV producers across Ibero-America, with separate onboarding flows and controlled review of submitted material.",
    argument:
      "Submitted files live in object storage with signed, access-controlled downloads and an audit trail for every review.",
    technologies: ["Object storage", "Signed downloads", "Access control"],
  },
  {
    slug: "ticketya",
    title: "Ticketya",
    kicker: "Joint degree thesis",
    role: "Degree thesis",
    status: "Completed · Defended",
    date: "Jul 2026",
    tier: 1,
    featured: false,
    summary:
      "My joint degree thesis: an event platform with capacity rules, five-minute ticket holds, unique QR codes, and checks that block publishing until tickets are configured.",
    argument:
      "Shipped alongside full engineering docs: functional requirements, acceptance criteria, data models, architecture, and security rationale.",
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
    kicker: "Internal ops automation",
    role: "Solutions Intern & L1 Support Lead",
    status: "Delivered",
    date: "Jan–May 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "Built a Python script plugged into internal client systems that saved the team around 40 hours of manual work, and designed an internal licensing platform using SoftExpert and SOAP APIs.",
    argument:
      "Worked inside live enterprise workflows across ScannerVision, DocuClass, internal licensing, and L1 support.",
    technologies: ["Python", "SOAP", "SoftExpert", "Enterprise workflows"],
  },
  {
    slug: "pucemprende",
    title: "PUCEmprende",
    kicker: "Front-end & team lead",
    role: "Front-end Lead",
    status: "Completed",
    date: "May–Jul 2025",
    tier: 1,
    featured: false,
    summary:
      "Led the responsive Vue 3 frontend and UX flows while coordinating a five-person team building against Laravel APIs, JWT auth, and CI/CD.",
    argument:
      "Owned the frontend build and kept a five-person team shipping together.",
    technologies: ["Vue 3", "Bootstrap", "Laravel", "REST APIs", "JWT"],
  },
  {
    slug: "sirma",
    title: "SIRMA",
    kicker: "Medical records system",
    role: "Architecture & development lead",
    status: "Completed",
    date: "Mar–Jul 2025",
    tier: 1,
    featured: false,
    summary:
      "A digital medical records app built for rural and underserved clinics, focused on cutting transcription mistakes and keeping patient data organized.",
    argument:
      "Built with Vue 3, NestJS, and MySQL, keeping Gemini analysis experiments separate from the core records flow.",
    technologies: ["Vue 3", "NestJS", "MySQL", "Gemini experiments"],
  },
  {
    slug: "paws-and-tails",
    title: "Paws & Tails",
    kicker: "University project",
    role: "University project",
    status: "Completed",
    date: "May 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "A university e-commerce build across web and mobile (Vue, C#/.NET, and Flutter on Azure) with a product catalogue, backend services, caching, and load testing.",
    argument:
      "One product catalogue and backend serving both web and mobile apps on Azure.",
    technologies: ["Vue", "C#/.NET", "Flutter", "Azure", "Caching"],
  },
];

export type SkillGroup = { title: string; items: readonly string[] };
export type Education = {
  credential: string;
  institution: string;
  date: string;
};
export type Certification = {
  name: string;
  detail: string;
  date: string;
  state: "completed" | "expired" | "in-progress";
};

export const skillGroups: readonly SkillGroup[] = [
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

export const education: readonly Education[] = [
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

export const certifications: readonly Certification[] = [
  {
    name: "AWS Academy badges",
    detail:
      "ML for NLP, Data Engineering, ML Foundations, Cloud Foundations",
    date: "Issued Jun 2026",
    state: "completed",
  },
  {
    name: "Cambridge English: Advanced",
    detail: "Grade A · CEFR C2",
    date: "Jan 2026",
    state: "completed",
  },
  {
    name: "CompTIA Security+",
    detail: "Certification completed",
    date: "Expired May 2026",
    state: "expired",
  },
  {
    name: "Google Cloud Associate Cloud Engineer",
    detail: "Certification preparation",
    date: "In progress",
    state: "in-progress",
  },
] as const;
