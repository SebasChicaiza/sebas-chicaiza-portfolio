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
    title: "Sebastian Chicaiza | Product Engineer, Software & AI",
    description:
      "Product engineer in Quito. I work with businesses to understand what they need, design the solution, and deliver software and AI systems end to end.",
    jobTitle: "Product Engineer, Software & AI",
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
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  hero: {
    eyebrow: "Product engineer · Software & AI",
    lead: "I sit down with the people running the business, figure out what they need, design the solution, and deliver it working.",
    sub: "I handle it end to end, from the first conversation to the software and AI people end up using. Some teams call that a forward-deployed engineer.",
    email: "Send me an email",
    signal: "Right now",
    available: "Open to talk",
    facts: [
      ["Now", "Leading Mundo Textil’s internal app and Planeiro’s backend and AI"],
      ["Based in", "Quito, Ecuador · UTC-5"],
      ["Open to", "Product, backend, and AI work, remote or in Quito"],
      ["Languages", "Spanish (native) · English (C2)"],
    ],
  },
  trace: {
    title: "Request flow",
    state: "Checks active",
    input: "INPUT",
    govern: "RULES",
    prove: "VERIFY",
    act: "ACT",
  },
  work: {
    eyebrow: "Selected work",
    title: "Five projects up close.",
    intro:
      "Each one starts with what the business needed, then gets into the technical decisions behind it.",
    open: "Read case study",
    visitSite: "Visit site",
    visitProject: "Visit project",
  },
  more: {
    eyebrow: "More projects",
    title: "Other things I’ve built.",
    intro:
      "Earlier client work, internal tools, and university projects across a few different stacks.",
  },
  about: {
    eyebrow: "About me",
    title: "A bit about how I work.",
    paragraphs: [
      "I graduated in Information Systems Engineering in July 2026, here in Quito. By then I was already shipping systems for real businesses and explaining my technical choices to clients directly.",
      "In October 2025 I started a small software and AI studio. Running it meant handling the whole cycle: scoping the problem, picking the stack, running demos, and shipping the final build. Nurburg Imports, which I built with a partner, and several client automations came out of that.",
      "Right now I lead the internal platform at Mundo Textil and the backend and AI side of Planeiro. I do my best work when I can talk straight to the people who’ll use the app, figure out what’s slowing them down, and stay involved once it’s live.",
    ],
  },
  skills: {
    eyebrow: "Tools & stack",
    title: "What I actually build with.",
    intro:
      "I work mostly in Python, TypeScript/Node, and Java/Spring Boot, and pick whichever fits the project best.",
  },
  foundation: {
    eyebrow: "Background",
    title: "Education & certifications.",
    education: "Education",
    certifications: "Certifications",
    expired: "Expired",
    inProgress: "In progress",
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Got a project or a role? Let’s talk.",
    body: `${profile.availability} ${profile.authorization}`,
  },
  study: {
    back: "Selected work",
    status: "Status",
    date: "Date",
    role: "Role",
    context: "Location",
    sections: ["The problem", "The hard part", "How I solved it", "The result"],
    builtWith: "Built with",
    navLabel: "Case study navigation",
    next: "Next case study",
    diagram: "How it works",
    diagramNote: "Key rule",
  },
  diagram: {
    quotation: {
      contexts: ["Customer", "Vehicle", "Garage", "Organization", "Pricing rule"],
      gate: "Saved quote snapshot",
      gateText: "Links locked in + original math saved",
      result: "Finalized · locked · reproducible",
    },
    agent: {
      steps: ["Plan", "Check rules", "Run tool", "Verify", "Reply"],
      gate: "Proof check",
      gateText:
        "The agent only confirms a booking after the tool proves it went through.",
    },
    migration: {
      from: "DigitalOcean (live)",
      gate: "Moved together",
      items: [
        "Files & thousands of images",
        "~900 products & store pages",
        "Transactions & server config",
      ],
      to: "Google Cloud · zero data loss",
    },
    marketplace: {
      steps: ["Traveller asks", "AI suggests", "Backend verifies", "Traveller books"],
      gate: "Payment rule",
      gateText:
        "Hold the payment, confirm the spot with the supplier, then charge.",
    },
    operations: {
      steps: ["Tablet order", "Send queue", "Approvals", "Company ERP"],
      gate: "No duplicate orders",
      gateText:
        "Orders can be saved offline and retried safely. The ERP only records each one once.",
    },
  },
};

export type SiteCopy = typeof en;

const es: SiteCopy = {
  meta: {
    title: "Sebastian Chicaiza | Product engineer, software e IA",
    description:
      "Product engineer en Quito. Hablo con los negocios, entiendo qué necesitan, diseño la solución y entrego sistemas de software e IA de principio a fin.",
    jobTitle: "Product engineer, software e IA",
    ogLocale: "es_EC",
  },
  nav: {
    skip: "Saltar al contenido",
    home: "Sebastian Chicaiza, inicio",
    label: "Navegación principal",
    work: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    switchLabel: "View in English",
    toLight: "Cambiar al tema claro",
    toDark: "Cambiar al tema oscuro",
  },
  hero: {
    eyebrow: "Product engineer · Software e IA",
    lead: "Me siento con la gente del negocio, entiendo qué necesita, diseño la solución y la entrego funcionando.",
    sub: "Me encargo de todo el camino: desde la primera conversación hasta el software y la IA que la gente termina usando.",
    email: "Escríbeme",
    signal: "Ahora mismo",
    available: "Abierto a conversar",
    facts: [
      ["Ahora", "Lidero la plataforma interna de Mundo Textil y el backend e IA de Planeiro"],
      ["Ubicación", "Quito, Ecuador · UTC-5"],
      ["Abierto a", "Proyectos y puestos de producto, backend e IA, en remoto o en Quito"],
      ["Idiomas", "Español nativo · Inglés C2"],
    ],
  },
  trace: {
    title: "Flujo del sistema",
    state: "Controles activos",
    input: "ENTRADA",
    govern: "REGLAS",
    prove: "PRUEBA",
    act: "ACCIÓN",
  },
  work: {
    eyebrow: "Proyectos destacados",
    title: "Cinco proyectos por dentro.",
    intro:
      "En cada uno cuento primero qué necesitaba el negocio y después cómo resolví la parte técnica.",
    open: "Leer el caso",
    visitSite: "Visitar sitio",
    visitProject: "Ver proyecto",
  },
  more: {
    eyebrow: "Más proyectos",
    title: "Otros proyectos que he hecho.",
    intro:
      "Trabajos anteriores para clientes, herramientas internas y proyectos universitarios con distintas tecnologías.",
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Un poco sobre cómo trabajo.",
    paragraphs: [
      "Me gradué en Ingeniería en Sistemas de Información en julio de 2026, aquí en Quito. Para ese momento ya estaba entregando software en producción para empresas reales y explicando mis decisiones técnicas directamente a los clientes.",
      "En octubre de 2025 fundé un pequeño estudio de software e IA. Llevarlo significó hacerme cargo de todo: entender el problema con el cliente, diseñar la arquitectura, mostrar avances y entregar el sistema listo. De ahí salieron Nurburg Imports, que hice con un socio, y varias automatizaciones.",
      "Hoy lidero la plataforma interna de Mundo Textil y la parte de backend e IA en Planeiro. Trabajo mejor cuando puedo hablar directamente con las personas que van a usar la aplicación, ver qué los frena en su día a día y quedarme cerca cuando ya está en marcha.",
    ],
  },
  skills: {
    eyebrow: "Herramientas",
    title: "Con qué suelo trabajar.",
    intro:
      "Me muevo sobre todo en Python, TypeScript/Node y Java/Spring Boot. Elijo la herramienta según lo que pide el proyecto.",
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
    eyebrow: "Contacto",
    title: "¿Tienes algo en mente? Hablemos.",
    body: "Abierto a proyectos y puestos de producto, backend e IA, en remoto o en Quito. Tengo autorización de trabajo en Ecuador; fuera del país necesito patrocinio de visa.",
  },
  study: {
    back: "Proyectos destacados",
    status: "Estado",
    date: "Fecha",
    role: "Rol",
    context: "Ubicación",
    sections: ["El problema", "Lo difícil", "Cómo lo resolví", "El resultado"],
    builtWith: "Tecnologías",
    navLabel: "Navegación entre casos",
    next: "Siguiente proyecto",
    diagram: "Cómo funciona",
    diagramNote: "Regla clave",
  },
  diagram: {
    quotation: {
      contexts: ["Cliente", "Vehículo", "Taller", "Organización", "Regla de precio"],
      gate: "Cotización congelada",
      gateText: "Datos vinculados + cálculo original guardado",
      result: "Final · bloqueada · reproducible",
    },
    agent: {
      steps: ["Planear", "Validar", "Ejecutar", "Verificar", "Responder"],
      gate: "Prueba obligatoria",
      gateText:
        "El agente solo confirma una cita si la herramienta devuelve prueba de que se creó.",
    },
    migration: {
      from: "DigitalOcean (activa)",
      gate: "Todo en bloque",
      items: [
        "Archivos y miles de imágenes",
        "~900 productos y páginas",
        "Transacciones y servidor",
      ],
      to: "Google Cloud · sin pérdida de datos",
    },
    marketplace: {
      steps: ["El viajero pregunta", "La IA sugiere", "El backend verifica", "El viajero reserva"],
      gate: "Regla de pago",
      gateText:
        "Se retiene el pago, el proveedor confirma la reserva y solo entonces se cobra.",
    },
    operations: {
      steps: ["Pedido en tableta", "Cola de envío", "Aprobaciones", "ERP de la empresa"],
      gate: "Sin pedidos duplicados",
      gateText:
        "Un pedido se guarda sin conexión y se reintenta sin riesgo. Al ERP solo llega una copia.",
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
