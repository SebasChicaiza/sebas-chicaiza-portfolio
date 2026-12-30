import type {
  Certification,
  Education,
  Project,
  SkillGroup,
} from "@/data/portfolio";

export const projectsEs: readonly Project[] = [
  {
    slug: "mundo-textil",
    title: "Mundo Textil",
    kicker: "Una plataforma para la operación diaria",
    role: "Líder técnico del proyecto e ingeniero de software",
    status: "En producción",
    date: "Sep 2026–actualidad",
    location: "Quito, Ecuador",
    tier: 1,
    featured: true,
    summary:
      "Una plataforma interna que conecta ventas, aprobaciones, cobranzas, inventario y compras con el ERP de la empresa. Pasó del primer commit a producción en unas siete semanas y la usan empleados de toda la empresa.",
    argument:
      "Un vendedor debe poder terminar un pedido sin conexión, y la empresa debe recibirlo exactamente una vez.",
    technologies: [
      "Integración con ERP",
      "AWS",
      "Trabajo sin conexión",
      "Pruebas automatizadas",
      "Web Push",
    ],
    caseStudy: {
      intro:
        "El trabajo empezó con las personas. Me senté con ventas, finanzas, operaciones y gerencia, entendí cómo trabajaban y lo convertí en maquetas, y luego en el software que usan hoy.",
      problem: [
        "Un pedido pasa por varios equipos: alguien lo vende, alguien aprueba el crédito o el precio, alguien cobra y alguien revisa el stock. El producto tenía que unir esos pasos y darle a cada rol la pantalla que necesita.",
        "Abarca pedidos y preventas, aprobaciones, cobranzas, inventario, compras, importaciones y conciliación de facturas de proveedores.",
      ],
      constraint: [
        "Los vendedores trabajan en tabletas y pueden perder la conexión a mitad de un pedido. Reintentar un envío fallido es fácil. Lo difícil es asegurar que el reintento nunca cree un segundo pedido.",
        "El ERP ya sostenía la operación, así que la plataforma tenía que escribir en un sistema en uso sin interrumpirlo. Además, teníamos unas siete semanas y un equipo muy pequeño.",
      ],
      decision: [
        "Los pedidos se pueden preparar sin conexión y esperan en una cola de envío. Cada entrega al ERP es idempotente: repetirla tiene el mismo efecto que enviarla una sola vez.",
        "Comparé el flujo nuevo con el proceso manual antes de depender de él. Después hicimos un piloto de cuatro días con usuarios e incorporé sus comentarios a la versión final.",
        "Dirigí a un ingeniero y a agentes de IA mientras diseñaba y programaba con ellos. Las pruebas automatizadas, los mínimos de cobertura y las decisiones de arquitectura por escrito mantuvieron ese ritmo bajo control.",
      ],
      outcome: [
        "La plataforma está en producción, la usan empleados de toda la empresa y escribe en el ERP real.",
        "A finales de octubre de 2026 el proyecto superaba las 4.800 pruebas automatizadas, con las 114 comprobaciones de extremo a extremo aprobadas. Son cifras del proyecto, compartidas con el equipo y sus herramientas.",
      ],
      decisionQuote:
        "Perder la conexión puede retrasar un pedido. Nunca debe perderlo ni enviarlo dos veces.",
      diagram: "operations",
    },
  },
  {
    slug: "planeiro",
    title: "Planeiro",
    kicker: "Primero las reglas, después las recomendaciones",
    role: "Líder de backend e IA, cofundado con un equipo pequeño",
    status: "En línea",
    date: "Feb 2026–actualidad",
    location: "Remoto",
    url: "https://planeiro.com/",
    tier: 1,
    featured: true,
    summary:
      "Una plataforma de viajes donde le cuentas tu plan a una IA, comparas actividades reales y las reservas. El catálogo tiene más de 4.500 actividades. Lidero la arquitectura del backend y de la IA junto al equipo fundador.",
    argument:
      "La IA puede sugerir un tour. Solo el backend puede decir cuánto cuesta y si está disponible.",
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
        "Planear un viaje en un chat es natural. Vender algo en ese chat es otro problema: una respuesta equivocada sobre un precio o una fecha termina en un cobro real a una persona real.",
      problem: [
        "Un viajero puede escribir: «tengo un fin de semana libre en Quito con mis papás, y a mi papá le duelen las rodillas». El sistema tiene que entenderlo, encontrar actividades adecuadas y explicar la elección con palabras sencillas.",
        "Detrás de la conversación hay un marketplace completo: catálogo, precios por opción y fecha, cotizaciones, pagos, reservas, cancelaciones, reembolsos e integración con el proveedor.",
      ],
      constraint: [
        "Los modelos de lenguaje inventan detalles. Aquí, un precio, un horario o un dato de accesibilidad inventado puede costarle dinero a alguien o llevarlo a una actividad que no le conviene.",
        "Además, el pago y la confirmación del proveedor ocurren en sistemas distintos. Nunca se debe cobrar por un cupo que el proveedor no confirmó.",
      ],
      decision: [
        "Separé las responsabilidades. Java controla precios, disponibilidad, condiciones y dinero. PostgreSQL es la fuente de verdad. Un servicio aparte en Python y LangGraph interpreta el pedido, y luego recomienda y explica actividades del catálogo real.",
        "Antes de que una respuesta llegue al viajero, el backend la valida contra el catálogo. Si el servicio de IA falla, una alternativa determinista mantiene el producto utilizable.",
        "El pago sigue la misma regla: retener el dinero, confirmar el cupo con el proveedor y solo entonces cobrar.",
      ],
      outcome: [
        "Planeiro está en línea en planeiro.com con más de 4.500 actividades publicadas, y los pagos reales se abrieron en diciembre de 2026.",
        "Es un producto nuevo, así que aquí no publico cifras de uso ni de ingresos. La mejor forma de evaluarlo es abrirlo y planear un día.",
      ],
      decisionQuote:
        "La IA recomienda. El backend decide. El viajero paga solo por lo que se confirmó.",
      diagram: "marketplace",
    },
  },
  {
    slug: "nurburg-imports",
    title: "Nurburg Imports",
    kicker: "Cotizaciones que no cambian solas",
    role: "Ingeniero de software e IA, proyecto para cliente",
    status: "Entregado",
    date: "Ago 2026",
    location: "Quito, Ecuador",
    url: "https://nurburgimports.com/",
    tier: 1,
    featured: true,
    summary:
      "Una plataforma de venta y cotización de repuestos automotrices donde cada cotización conserva el cliente, el vehículo, el taller, la organización y el precio correctos.",
    argument:
      "Una cotización debe significar lo mismo meses después, aunque las reglas de precios hayan cambiado.",
    technologies: [
      "Next.js",
      "React",
      "APIs REST",
      "OpenAPI",
      "Modelado relacional",
    ],
    caseStudy: {
      intro:
        "La tienda era solo la parte visible. Detrás de cada cotización había un sistema más difícil: clientes, vehículos, talleres, organizaciones, colaboradores, perfiles de precios, estados y reglas que seguirían cambiando después de emitirla.",
      problem: [
        "Nurburg Imports necesitaba una plataforma de venta y cotización de repuestos para su negocio en Quito. Una cotización solo era correcta si correspondía al cliente, vehículo, taller, organización, configuración de precios y colaboradores adecuados.",
        "El panel de administración debía reunir toda la operación: productos, clientes, cotizaciones, productos cotizados, reglas de precios, usuarios, roles, permisos y configuración. Los accesos pendientes o desactivados también debían seguir visibles para los administradores.",
      ],
      constraint: [
        "Las reglas de precios siguen cambiando después de crear una cotización. Si una cotización antigua se recalculara con las reglas de hoy, el sistema reescribiría en silencio el registro comercial. Las cotizaciones finalizadas también debían quedar protegidas.",
        "El control de acceso tenía una trampa parecida. El rol en la plataforma, el rol en la organización, el estado de la membresía y los permisos efectivos responden a preguntas distintas. Tratarlos como un solo rol haría más difícil explicar y auditar los casos límite.",
      ],
      decision: [
        "Organicé el backend en capas Controller → Service → Mapper → Repository → DTO, con documentación OpenAPI, manejo centralizado de errores, validación y un formato de respuesta único.",
        "La decisión importante fue guardar el cálculo junto con la cotización. Los cambios de precio posteriores no la reescriben, y una cotización finalizada es inmutable. También mantuve separadas las cuatro capas de autorización, con versiones de permisos, vencimiento de sesión y un registro de auditoría para las acciones sensibles.",
        "Las protecciones cubren los casos incómodos: un administrador no puede bloquearse a sí mismo, eliminar al último administrador ni hacer desaparecer los accesos pendientes.",
      ],
      outcome: [
        "Entregué la plataforma en agosto de 2026, con un panel en React y Next.js para la gestión comercial y el control de acceso.",
        "Las cotizaciones históricas conservan el cálculo con el que se emitieron. Las acciones administrativas sensibles siguen reglas explícitas y quedan registradas.",
      ],
      decisionQuote:
        "Cuando una cotización es final, su cálculo le pertenece a la cotización.",
      diagram: "quotation",
    },
  },
  {
    slug: "nexi",
    title: "Nexi",
    kicker: "Pruebas antes de confirmar",
    role: "Ingeniero de software e IA, estudio independiente",
    status: "Construido · Sin lanzar",
    date: "2025–2026",
    url: "https://nexalforge.com/en/nexi/spas-salons",
    tier: 2,
    featured: true,
    summary:
      "Una recepcionista con IA para salones y spas, con límites estrictos sobre las reservas, las confirmaciones, los datos de cada negocio y el momento en que debe intervenir una persona.",
    argument:
      "Un chatbot puede escribir una frase equivocada. Un agente puede ejecutar una acción equivocada. Nexi está diseñado alrededor de esa diferencia.",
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
        "Nexi empezó con una pregunta de confiabilidad: ¿cómo evitas que un agente convierta una respuesta segura en una confirmación falsa? En una conversación sobre citas, decir «reservado» tiene que significar que la reserva existe.",
      problem: [
        "El agente está diseñado para responder preguntas, calificar interesados, recomendar servicios, conversar sobre citas, dar seguimiento y pasar la conversación a una persona en WhatsApp, Instagram y Messenger.",
        "También debe atender a distintos negocios sin convertirse en un código separado para cada uno. La configuración va de los valores de la plataforma a los de cada sector y, por último, a los de cada negocio.",
      ],
      constraint: [
        "Si falta el profesional, el servicio o el local, el agente no puede adivinarlo. Las llamadas de reserva pueden repetirse. Las conversaciones llegan incompletas. Las credenciales y los registros de cada negocio también requieren cuidado.",
        "Un prompt no puede garantizar todo eso. El sistema necesita límites firmes sobre las herramientas y las reservas, y un camino claro hacia una persona cuando el agente deba detenerse.",
      ],
      decision: [
        "El ciclo es planear → controlar → ejecutar → revisar → responder. El control ocurre antes de cualquier acción externa. Después, una comprobación decide si hay evidencia suficiente para confirmar algo al usuario.",
        "Las reservas son idempotentes y la información faltante se representa de forma explícita, para seguir la conversación sin adivinar. Los límites de las herramientas, el paso a una persona y la protección de datos forman parte del sistema.",
        "Migré componentes a LangGraph y comparé en paralelo sus resultados con los del camino anterior. También incluye detección de español.",
      ],
      outcome: [
        "Nexi está construido y no ha tenido un lanzamiento comercial. Su regla central ya está clara: sonar seguro no es una prueba, sobre todo cuando el agente habla de una acción externa.",
        "Investigué o planifiqué integraciones con Boulevard, Mindbody/Booker, Meevo, Phorest, Square Appointments, Vagaro, Fresha y GlossGenius. Siguen siendo objetivos de investigación y no están en funcionamiento.",
      ],
      decisionQuote:
        "El agente solo puede decir «reservado» cuando el resultado de la herramienta lo demuestra.",
      diagram: "agent",
    },
  },
  {
    slug: "astrowest-migration",
    title: "Migración de Astrowest",
    kicker: "Continuidad bajo presión",
    role: "Ingeniero de software freelance",
    status: "Entregado",
    date: "Sep 2025–jun 2026",
    location: "Nueva York · Remoto",
    url: "https://astrowest.com/",
    tier: 1,
    featured: true,
    summary:
      "El traslado de una tienda en línea activa de DigitalOcean a Google Cloud: unos 900 productos, miles de imágenes, páginas de clientes y datos de transacciones, sin pérdida de datos.",
    argument:
      "Encender un servidor nuevo era la parte fácil. Lo difícil era mover una tienda en funcionamiento sin romper el negocio.",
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
        "Esta migración no tenía botón de pausa. La tienda ya operaba, así que cada decisión debía proteger el negocio y sus datos mientras los problemas aparecían en tiempo real.",
      problem: [
        "Astrowest necesitaba mover su tienda WordPress/WooCommerce de DigitalOcean a Google Cloud. Tenía unos 900 productos, miles de imágenes, páginas de clientes y datos de transacciones.",
        "El trabajo también incluyó un proceso en TypeScript para sincronizar el inventario y el catálogo entre WooCommerce y Wayfair, y un servidor de pruebas para medir mejoras de velocidad antes de publicarlas.",
      ],
      constraint: [
        "La tienda estaba atendiendo clientes y perder datos era inaceptable. Los problemas cruzaban el servidor, WordPress, los plugins y los scripts propios.",
        "La migración se concentró en cerca de una semana. Tuve que diagnosticar y resolver cada problema donde aparecía.",
      ],
      decision: [
        "Traté los archivos, la configuración del servidor, las imágenes, las páginas y las transacciones como una sola unidad. La tienda tenía que llegar completa.",
        "Mantuve los experimentos de velocidad en un servidor de pruebas hasta que estuvieron listos. La sincronización con Wayfair quedó en su propio proceso para no complicar la migración.",
      ],
      outcome: [
        "La tienda pasó de DigitalOcean a Google Cloud sin pérdida de datos.",
        "El cliente también quedó con un entorno de pruebas y una sincronización de inventario que redujo el mantenimiento manual del catálogo.",
      ],
      decisionQuote:
        "El trabajo terminaba cuando la tienda y sus datos llegaban completos.",
      diagram: "migration",
    },
  },
  {
    slug: "sonora-red",
    title: "Sonora Red",
    kicker: "Marketplace creativo seguro",
    role: "Ingeniero de software",
    status: "Completado",
    date: "Jun 2026",
    url: "https://sonorared.com",
    tier: 1,
    featured: false,
    summary:
      "Un marketplace que conecta a músicos con productoras de cine y televisión de Iberoamérica, con registros separados y revisión del material enviado.",
    argument:
      "El almacenamiento, las descargas con acceso controlado, la revisión administrativa y la auditoría protegen el material creativo.",
    technologies: [
      "Almacenamiento de archivos",
      "Descargas firmadas",
      "Control de acceso",
    ],
  },
  {
    slug: "ticketya",
    title: "Ticketya",
    kicker: "Reglas de negocio explícitas",
    role: "Tesis de grado",
    status: "Completado · Defendido",
    date: "Jul 2026",
    tier: 1,
    featured: false,
    summary:
      "Mi tesis de grado, desarrollada y defendida en equipo: una plataforma para eventos masivos con control de aforo, reservas temporales de cinco minutos, publicación controlada y entradas con código QR único.",
    argument:
      "Incluye requisitos funcionales, criterios de aceptación, modelos de datos, arquitectura por capas y justificación de seguridad.",
    technologies: ["Next.js", "Spring Boot", "Java/JPA", "PostgreSQL", "JWT"],
  },
  {
    slug: "ecuacopia-automation",
    title: "Automatización empresarial",
    kicker: "Automatizar dentro de lo que ya existe",
    role: "Pasante de soluciones y líder de soporte L1",
    status: "Entregado",
    date: "Ene–may 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "Una automatización en Python integrada con sistemas internos recuperó unas 40 horas de trabajo del equipo. También diseñé una plataforma interna de licencias con SoftExpert y APIs SOAP.",
    argument:
      "El trabajo se integró en procesos con ScannerVision, DocuClass, sistemas internos, licencias y soporte L1.",
    technologies: ["Python", "SOAP", "SoftExpert", "Procesos empresariales"],
  },
  {
    slug: "pucemprende",
    title: "PUCEmprende",
    kicker: "Entrega coordinada",
    role: "Líder de frontend",
    status: "Completado",
    date: "May–jul 2025",
    tier: 1,
    featured: false,
    summary:
      "Lideré la implementación en Vue 3 y los flujos de experiencia de usuario, y coordiné a un equipo de cinco personas que trabajaba con APIs en Laravel, JWT y CI/CD.",
    argument:
      "El liderazgo incluyó la implementación y la coordinación necesaria para que la entrega avanzara.",
    technologies: ["Vue 3", "Bootstrap", "Laravel", "APIs REST", "JWT"],
  },
  {
    slug: "sirma",
    title: "SIRMA",
    kicker: "Sistemas para contextos con pocos recursos",
    role: "Líder de arquitectura y desarrollo",
    status: "Completado",
    date: "Mar–jul 2025",
    tier: 1,
    featured: false,
    summary:
      "Un sistema integrado de historias clínicas pensado para zonas rurales y con pocos recursos, para digitalizar registros y reducir errores de transcripción.",
    argument:
      "Usa Vue 3, NestJS y MySQL, con los experimentos de análisis con Gemini separados del flujo principal de registros.",
    technologies: ["Vue 3", "NestJS", "MySQL", "Experimentos con Gemini"],
  },
  {
    slug: "paws-and-tails",
    title: "Paws & Tails",
    kicker: "Comercio web y móvil",
    role: "Proyecto universitario",
    status: "Completado",
    date: "May 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "Un proyecto universitario de comercio electrónico con versión web y aplicación móvil, catálogo de productos, backend, caché, pruebas de carga y despliegue en Azure.",
    argument:
      "Un mismo catálogo para clientes en Vue y Flutter, con servicios en C#/.NET.",
    technologies: ["Vue", "C#/.NET", "Flutter", "Azure", "Caché"],
  },
];

export const skillGroupsEs: readonly SkillGroup[] = [
  {
    title: "Backend y APIs",
    items: [
      "Python",
      "TypeScript / Node.js",
      "Java / Spring Boot",
      "NestJS",
      "Laravel",
      "APIs REST",
      "JWT / OAuth2",
      "SOAP",
      "Webhooks",
      "JPA",
      "Prisma",
    ],
  },
  {
    title: "Sistemas con IA",
    items: [
      "LangGraph",
      "LangChain",
      "Flujos con agentes",
      "Uso de herramientas",
      "RAG",
      "Diseño de prompts",
      "Desarrollo guiado por evaluaciones",
      "Control de agentes",
      "Ingeniería de contexto",
    ],
  },
  {
    title: "Datos e infraestructura",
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
    title: "Frontend y automatización",
    items: [
      "Next.js",
      "React",
      "Vue 3",
      "Flutter",
      "Tailwind CSS",
      "Figma",
      "n8n",
      "Scripts en Python",
      "Integración de APIs",
    ],
  },
];

export const educationEs: readonly Education[] = [
  {
    credential: "Ingeniería en Sistemas de Información",
    institution: "Pontificia Universidad Católica del Ecuador",
    date: "Graduado en jul 2026",
  },
  {
    credential: "Diploma en Ciberseguridad",
    institution: "Toronto School of Management",
    date: "Sep 2021–ago 2022",
  },
];

export const certificationsEs: readonly Certification[] = [
  {
    name: "Insignias de AWS Academy",
    detail:
      "ML para NLP, Data Engineering, fundamentos de ML y fundamentos de Cloud",
    date: "Emitidas en jun 2026",
    state: "completed",
  },
  {
    name: "Cambridge English: Advanced",
    detail: "Calificación A · MCER C2",
    date: "Ene 2026",
    state: "completed",
  },
  {
    name: "CompTIA Security+",
    detail: "Certificación completada",
    date: "Venció en may 2026",
    state: "expired",
  },
  {
    name: "Google Cloud Associate Cloud Engineer",
    detail: "Preparación para la certificación",
    date: "En curso",
    state: "in-progress",
  },
];
