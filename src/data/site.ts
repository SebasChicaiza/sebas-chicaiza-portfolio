import {
  certifications,
  education,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import {
  certificationsEs,
  educationEs,
  projectsEs,
  skillGroupsEs,
} from "@/data/portfolio.es";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const siteUrl = "https://sebastian-chicaiza-portfolio.vercel.app";

/** Path for a locale. English lives at the root, Spanish under /es. */
export function localePath(locale: Locale, path = "/") {
  return locale === "es" ? `/es${path}` : path;
}

const en = {
  meta: {
    title: "Sebastian Chicaiza — AI-First Software Engineer",
    description:
      "Sebastian Chicaiza is an AI-first software engineer in Quito building backend systems, automations, integrations, and governed LLM agents.",
    jobTitle: "AI-First Software Engineer",
    ogLocale: "en_US",
  },
  nav: {
    skip: "Skip to content",
    home: "Sebastian Chicaiza, home",
    label: "Primary navigation",
    work: "Work",
    about: "About",
    contact: "Contact",
    switchLabel: "Ver en español",
    toLight: "Switch to light color theme",
    toDark: "Switch to dark color theme",
  },
  hero: {
    eyebrow: "Backend & AI systems engineer",
    lead: "I build backend systems, automations, and AI agents that still behave when the real world gets messy.",
    sub: "I work out of Quito and lead systems that are already in production.",
    email: "Email Sebastian",
    signal: "Current signal",
    available: "Open to talk",
    facts: [
      ["Now", "Leading Mundo Textil’s internal platform and Planeiro’s backend and AI"],
      ["Based", "Quito, Ecuador · UTC-5"],
      ["Open to", "Backend and AI projects and roles, remote or in Quito"],
      ["Languages", "Spanish, native · English, CEFR C2"],
    ],
  },
  trace: {
    title: "System trace",
    state: "Guardrails active",
    input: "INPUT",
    govern: "GOVERN",
    prove: "PROVE",
    act: "ACT",
  },
  work: {
    eyebrow: "Selected work",
    title: "Five projects. The decisions that mattered.",
    intro:
      "I wrote these around the hard part of the work: what could go wrong, what I chose, and why that choice held up.",
    open: "Open case study",
    visitSite: "Visit site",
    visitProject: "Visit project",
  },
  more: {
    eyebrow: "More engineering work",
    title: "The rest of the work.",
    intro:
      "Different domains and different stacks, with the same habit of making the rules explicit before the code gets clever.",
  },
  about: {
    eyebrow: "About",
    title: "A bit about how I work.",
    paragraphs: [
      "I graduated with a B.S. in Information Systems Engineering in July 2026. By then I was already making production decisions, explaining them to clients, and owning the result.",
      "In October 2025, I founded a small independent software and AI studio. It gave me the chance to handle the whole path: discovery, technical decisions, demos, feedback, and delivery. That is where I delivered Nurburg Imports and business automations for clients.",
      "Today I lead the internal platform at Mundo Textil and the backend and AI architecture at Planeiro. I like work where I can talk to the people who will use the system, understand what gets in their way, and stay until it runs.",
    ],
  },
  skills: {
    eyebrow: "Capabilities",
    title: "More than one comfortable stack.",
    intro:
      "I’ve used Python, TypeScript/Node, and Java/Spring Boot in real systems. The right choice depends on the job in front of me.",
  },
  foundation: {
    eyebrow: "Foundation",
    title: "Education & credentials.",
    education: "Education",
    certifications: "Certifications",
    expired: "Expired",
    inProgress: "In progress",
  },
  contact: {
    eyebrow: "Next conversation",
    title: "If the work looks relevant, let’s talk.",
    body: `${profile.availability} ${profile.authorization}`,
  },
  study: {
    back: "Selected work",
    status: "Status",
    date: "Date",
    role: "Role",
    context: "Context",
    sections: ["Problem", "Constraint", "Decision", "Outcome"],
    builtWith: "Built with",
    navLabel: "Case study navigation",
    next: "Next case study",
    diagram: "Architecture view",
    diagramNote: "System / decision",
  },
  diagram: {
    quotation: {
      contexts: ["Customer", "Vehicle", "Garage", "Organization", "Pricing profile"],
      gate: "Quotation snapshot",
      gateText: "Resolved relationships + preserved calculation",
      result: "Finalized · immutable · reproducible",
    },
    agent: {
      steps: ["Plan", "Govern", "Execute", "Reflect", "Respond"],
      gate: "Proof gate",
      gateText:
        "A confirmation can pass only when the tool result proves the external action succeeded.",
    },
    migration: {
      from: "DigitalOcean production",
      gate: "Continuity boundary",
      items: [
        "Files + thousands of images",
        "~900 products + customer pages",
        "Transactional data + server configuration",
      ],
      to: "Google Cloud · zero data loss",
    },
    marketplace: {
      steps: ["Traveller asks", "AI suggests", "Backend checks", "Traveller books"],
      gate: "Payment rule",
      gateText:
        "Hold the money, confirm the place with the supplier, then collect.",
    },
    operations: {
      steps: ["Tablet order", "Send queue", "Approvals", "Company ERP"],
      gate: "Exactly-once effect",
      gateText:
        "An order can be drafted offline and retried safely. The ERP keeps a single copy.",
    },
  },
};

export type SiteCopy = typeof en;

const es: SiteCopy = {
  meta: {
    title: "Sebastian Chicaiza — Ingeniero de software, backend e IA",
    description:
      "Sebastian Chicaiza es ingeniero de software en Quito. Construye sistemas de backend, automatizaciones, integraciones y agentes de IA con reglas claras.",
    jobTitle: "Ingeniero de software, backend e IA",
    ogLocale: "es_EC",
  },
  nav: {
    skip: "Saltar al contenido",
    home: "Sebastian Chicaiza, inicio",
    label: "Navegación principal",
    work: "Trabajo",
    about: "Sobre mí",
    contact: "Contacto",
    switchLabel: "View in English",
    toLight: "Cambiar al tema claro",
    toDark: "Cambiar al tema oscuro",
  },
  hero: {
    eyebrow: "Ingeniero de backend e IA",
    lead: "Construyo sistemas de backend, automatizaciones y agentes de IA que siguen funcionando cuando el mundo real se complica.",
    sub: "Trabajo desde Quito y lidero sistemas que ya están en producción.",
    email: "Escribirme",
    signal: "En este momento",
    available: "Abierto a conversar",
    facts: [
      ["Ahora", "Lidero la plataforma interna de Mundo Textil y el backend y la IA de Planeiro"],
      ["Ubicación", "Quito, Ecuador · UTC-5"],
      ["Abierto a", "Proyectos y puestos de backend e IA, en remoto o en Quito"],
      ["Idiomas", "Español nativo · Inglés C2"],
    ],
  },
  trace: {
    title: "Traza del sistema",
    state: "Controles activos",
    input: "ENTRADA",
    govern: "CONTROL",
    prove: "PRUEBA",
    act: "ACCIÓN",
  },
  work: {
    eyebrow: "Trabajo seleccionado",
    title: "Cinco proyectos. Las decisiones que importaron.",
    intro:
      "Los escribí alrededor de la parte difícil: qué podía salir mal, qué elegí y por qué funcionó.",
    open: "Ver caso completo",
    visitSite: "Visitar sitio",
    visitProject: "Visitar proyecto",
  },
  more: {
    eyebrow: "Más proyectos",
    title: "El resto del trabajo.",
    intro:
      "Distintos sectores y tecnologías, con la misma costumbre: dejar claras las reglas antes de escribir código ingenioso.",
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Un poco sobre cómo trabajo.",
    paragraphs: [
      "Me gradué de Ingeniería en Sistemas de Información en julio de 2026. Para entonces ya tomaba decisiones en producción, se las explicaba a clientes y respondía por el resultado.",
      "En octubre de 2025 fundé un pequeño estudio independiente de software e IA. Ahí me encargué de todo el camino: entender el problema, tomar las decisiones técnicas, mostrar avances, recibir comentarios y entregar. Así nacieron Nurburg Imports y varias automatizaciones para clientes.",
      "Hoy lidero la plataforma interna de Mundo Textil y la arquitectura de backend e IA de Planeiro. Me gusta el trabajo en el que puedo hablar con quienes van a usar el sistema, entender qué les estorba y quedarme hasta que funcione.",
    ],
  },
  skills: {
    eyebrow: "Capacidades",
    title: "Cómodo en más de una tecnología.",
    intro:
      "He usado Python, TypeScript/Node y Java/Spring Boot en sistemas reales. La elección depende del problema.",
  },
  foundation: {
    eyebrow: "Formación",
    title: "Estudios y certificaciones.",
    education: "Estudios",
    certifications: "Certificaciones",
    expired: "Vencida",
    inProgress: "En curso",
  },
  contact: {
    eyebrow: "La próxima conversación",
    title: "Si este trabajo te sirve, hablemos.",
    body: "Abierto a proyectos y puestos de backend e IA, en remoto o en Quito. Tengo autorización de trabajo en Ecuador; fuera del país necesito patrocinio de visa.",
  },
  study: {
    back: "Trabajo seleccionado",
    status: "Estado",
    date: "Fecha",
    role: "Rol",
    context: "Contexto",
    sections: ["Problema", "Restricción", "Decisión", "Resultado"],
    builtWith: "Tecnologías",
    navLabel: "Navegación entre casos",
    next: "Siguiente caso",
    diagram: "Vista de arquitectura",
    diagramNote: "Sistema / decisión",
  },
  diagram: {
    quotation: {
      contexts: ["Cliente", "Vehículo", "Taller", "Organización", "Perfil de precios"],
      gate: "Cotización guardada",
      gateText: "Relaciones resueltas + cálculo conservado",
      result: "Final · inmutable · reproducible",
    },
    agent: {
      steps: ["Planear", "Controlar", "Ejecutar", "Revisar", "Responder"],
      gate: "Comprobación",
      gateText:
        "Una confirmación solo pasa cuando el resultado de la herramienta demuestra que la acción se completó.",
    },
    migration: {
      from: "Producción en DigitalOcean",
      gate: "Todo debe llegar completo",
      items: [
        "Archivos + miles de imágenes",
        "~900 productos + páginas de clientes",
        "Transacciones + configuración del servidor",
      ],
      to: "Google Cloud · sin pérdida de datos",
    },
    marketplace: {
      steps: ["El viajero pregunta", "La IA sugiere", "El backend verifica", "El viajero reserva"],
      gate: "Regla de pago",
      gateText:
        "Retener el dinero, confirmar el cupo con el proveedor y después cobrar.",
    },
    operations: {
      steps: ["Pedido en tableta", "Cola de envío", "Aprobaciones", "ERP de la empresa"],
      gate: "Un solo registro",
      gateText:
        "Un pedido se puede preparar sin conexión y reintentar sin riesgo. El ERP guarda una sola copia.",
    },
  },
};

const content = {
  en: { copy: en, projects, skillGroups, education, certifications },
  es: {
    copy: es,
    projects: projectsEs,
    skillGroups: skillGroupsEs,
    education: educationEs,
    certifications: certificationsEs,
  },
};

export function getContent(locale: Locale) {
  const selected = content[locale];
  return {
    ...selected,
    featured: selected.projects.filter((project) => project.featured),
    additional: selected.projects.filter((project) => !project.featured),
  };
}
