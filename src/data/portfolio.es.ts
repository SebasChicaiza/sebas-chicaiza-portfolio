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
    kicker: "Plataforma interna de operaciones",
    role: "Líder técnico y de producto",
    status: "En producción",
    date: "Sep 2026–actualidad",
    location: "Quito, Ecuador",
    tier: 1,
    featured: true,
    summary:
      "Aplicación interna que conecta ventas, aprobaciones, cobranzas, inventario y compras con el ERP de la empresa. En unas siete semanas pasó de cero a producción, y hoy la usan en toda la empresa.",
    argument:
      "Si falla la señal durante un pedido, queda guardado y entra al ERP una sola vez cuando vuelve la conexión.",
    technologies: [
      "Integración con ERP",
      "AWS",
      "Trabajo sin conexión",
      "Pruebas automatizadas",
      "Web Push",
    ],
    caseStudy: {
      intro:
        "Antes de programar, me senté con ventas, finanzas, operaciones y gerencia para ver cómo trabajaban en la práctica. Eso se convirtió en maquetas y luego en la aplicación que usan hoy.",
      problem: [
        "Un pedido pasa por varias áreas: alguien lo toma, alguien aprueba el crédito o el precio, alguien cobra y alguien revisa el inventario. Había que juntar todo en un solo lugar y darle a cada rol su propia vista.",
        "En total cubre pedidos y preventas, aprobaciones, cobranzas, inventario, compras, importaciones y conciliación de facturas de proveedores.",
      ],
      constraint: [
        "Los vendedores trabajan en tabletas y pueden quedarse sin señal a mitad de un pedido. Si la aplicación reintenta un envío que falló, ese reintento no puede crear un pedido duplicado.",
        "El ERP ya sostenía toda la operación, así que teníamos que escribir en un sistema vivo sin frenar el trabajo diario. Además contábamos con unas siete semanas y un equipo muy pequeño.",
      ],
      decision: [
        "Los pedidos se guardan sin conexión en una cola de envío. Cada escritura hacia el ERP es idempotente, así que si un envío se repite, el resultado es exactamente el mismo que enviarlo una vez.",
        "Antes de depender del sistema nuevo, lo comparé en paralelo contra el proceso manual. Después hicimos un piloto de cuatro días con usuarios reales e incorporé sus comentarios antes de pasar a producción.",
        "Coordiné a un ingeniero y a agentes de IA mientras diseñaba y programaba con ellos. Las pruebas automatizadas, los mínimos de cobertura y las decisiones de arquitectura documentadas mantuvieron ese ritmo bajo control.",
      ],
      outcome: [
        "La plataforma está en producción, la usan equipos de toda la empresa y escribe directamente en el ERP.",
        "A finales de octubre de 2026 el proyecto superaba las 4.800 pruebas automatizadas, con las 114 verificaciones de extremo a extremo en verde. Son cifras del proyecto completo, compartidas con el equipo y las herramientas.",
      ],
      decisionQuote:
        "Aunque la tableta se quede sin señal, el pedido llega al ERP una sola vez.",
      diagram: "operations",
    },
  },
  {
    slug: "planeiro",
    title: "Planeiro",
    kicker: "Plataforma de viajes con IA",
    role: "Cofundador · Líder de backend e IA",
    status: "En línea",
    date: "Feb 2026–actualidad",
    location: "Remoto",
    url: "https://planeiro.com/",
    tier: 1,
    featured: true,
    summary:
      "Una plataforma de viajes donde cuentas tu plan, comparas actividades reales y reservas. Ya tiene más de 4.500 actividades publicadas, y lidero el backend y la IA junto al equipo fundador.",
    argument:
      "La IA te ayuda a elegir actividades, y el backend revisa precios, disponibilidad y pagos antes de reservar.",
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
        "Planear un viaje por chat es muy cómodo, hasta que el chat se inventa un precio o una fecha y termina cobrándole mal a alguien. Diseñé el backend para evitar justo eso.",
      problem: [
        "Alguien puede escribir: «tengo un fin de semana libre en Quito con mis padres, y a mi padre le duelen las rodillas». La aplicación tiene que entender esa situación, buscar opciones reales en el catálogo y explicar por qué encajan.",
        "Detrás de ese chat hay toda una operación de comercio: catálogo, precios por fecha y opción, cotizaciones, pagos, reservas, cancelaciones, reembolsos e integración con proveedores.",
      ],
      constraint: [
        "Los modelos de lenguaje se inventan detalles con facilidad. Aquí, un precio, horario o dato de accesibilidad mal dado cuesta dinero o mete a alguien en una actividad que no puede hacer.",
        "Además, el cobro y la confirmación del proveedor ocurren en sistemas distintos, así que nadie puede pagar por una reserva que el proveedor no haya confirmado.",
      ],
      decision: [
        "Separé el sistema en dos. Java con Spring Boot controla precios, disponibilidad, reglas y cobros, usando PostgreSQL como fuente de verdad. Aparte, un servicio en Python y LangGraph interpreta el mensaje y recomienda actividades reales del catálogo.",
        "Cada respuesta de la IA pasa por una validación del backend contra el catálogo antes de mostrarse. Si el servicio de IA falla, una ruta determinista permite seguir usando la plataforma.",
        "Con los pagos aplicamos una secuencia clara: retenemos el dinero en Stripe, confirmamos la reserva con el proveedor y solo cobramos cuando la aprueba.",
      ],
      outcome: [
        "Planeiro está activo en planeiro.com con más de 4.500 actividades publicadas, y los pagos reales se abrieron en diciembre de 2026.",
        "Es un producto recién salido, así que no publico cifras de uso ni de ingresos. Lo mejor para conocerlo es entrar y planear un día de viaje.",
      ],
      decisionQuote:
        "La IA propone desde el catálogo, y solo pagas cuando el proveedor confirma.",
      diagram: "marketplace",
    },
  },
  {
    slug: "nurburg-imports",
    title: "Nurburg Imports",
    kicker: "Tienda y sistema de cotizaciones",
    role: "Ingeniero de software e IA, equipo de dos",
    status: "Entregado",
    date: "Ago 2026",
    location: "Quito, Ecuador",
    url: "https://nurburgimports.com/",
    tier: 1,
    featured: true,
    summary:
      "Tienda en línea y sistema de cotizaciones para repuestos automotrices en Quito, hecho con un socio. Cada cotización fija el cliente, vehículo, taller, organización y precio exactos.",
    argument:
      "Aunque cambien los precios después, cada cotización mantiene los números exactos que recibió el cliente.",
    technologies: [
      "Next.js",
      "React",
      "APIs REST",
      "OpenAPI",
      "Modelado relacional",
    ],
    caseStudy: {
      intro:
        "Detrás de la tienda había un flujo de cotizaciones complejo: cada precio depende del cliente, su vehículo, el taller, la organización y reglas que cambian con el tiempo.",
      problem: [
        "Nurburg Imports necesitaba vender y cotizar repuestos desde una sola plataforma en Quito. Para que una cotización sea correcta, tiene que cruzar bien el repuesto, cliente, vehículo, taller, organización, colaboradores y perfil de precios.",
        "También hacía falta un panel administrativo para llevar toda la operación: productos, clientes, cotizaciones, productos cotizados, reglas de precios, usuarios, roles, permisos y configuración. Los accesos pendientes o desactivados debían seguir visibles para los administradores.",
      ],
      constraint: [
        "Los precios no se quedan quietos después de mandar una cotización. Si el sistema la recalculara con las reglas nuevas, alteraría el historial comercial sin avisar. Y una vez cerrada, nadie debería poder editarla.",
        "Con los permisos pasaba algo parecido. El rol en la plataforma, el rol dentro de una organización, el estado de la membresía y los permisos efectivos son cuatro cosas distintas. Mezclarlas en un solo campo habría complicado cualquier auditoría.",
      ],
      decision: [
        "Estructuramos el backend en capas claras (Controller → Service → Mapper → Repository → DTO), con documentación OpenAPI, manejo centralizado de errores, validación y un formato único de respuesta.",
        "Cada cotización guarda su propio cálculo, de modo que cambios futuros de precios no la tocan, y al cerrarse queda bloqueada. También mantuvimos las cuatro capas de autorización separadas, con versiones de permisos, vencimiento de sesión, un endpoint autenticado /api/me y registro de auditoría en admin_audit_events.",
        "Añadimos controles para evitar errores graves de administración: nadie puede bloquearse a sí mismo, borrar al último administrador ni hacer que los accesos pendientes desaparezcan del panel.",
      ],
      outcome: [
        "Mi socio y yo entregamos la plataforma en agosto de 2026 junto con el panel en React y Next.js para llevar cotizaciones, catálogo y permisos.",
        "Las cotizaciones viejas conservan el cálculo original, y cada acción sensible de administración pasa por reglas explícitas y queda auditada.",
      ],
      decisionQuote:
        "Cada cotización guarda su propio cálculo y se bloquea al cerrarla.",
      diagram: "quotation",
    },
  },
  {
    slug: "nexi",
    title: "Nexi",
    kicker: "Recepcionista con IA para salones",
    role: "Ingeniero de software e IA, estudio independiente",
    status: "Construido · Sin lanzar",
    date: "2025–2026",
    url: "https://nexalforge.com/en/nexi/spas-salons",
    tier: 2,
    featured: true,
    summary:
      "Recepcionista con IA para salones y spas en WhatsApp, Instagram y Messenger, con reglas estrictas para agendar citas, separar datos de cada negocio y pasar la conversación a una persona.",
    argument:
      "El agente solo puede decirle al cliente que su cita está reservada cuando la herramienta confirma que realmente se creó.",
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
        "Diseñé Nexi a partir de una preocupación muy concreta: una IA suena convencida incluso cuando una reserva falló. Si le dice a un cliente «ya tienes cita», esa cita tiene que existir.",
      problem: [
        "El agente responde dudas frecuentes, califica interesados, recomienda servicios, coordina citas, hace seguimiento y pasa conversaciones al equipo humano en WhatsApp, Instagram y Messenger.",
        "También atiende a varios negocios desde un mismo código. La configuración baja por niveles: valores base de la plataforma, ajustes por sector y reglas propias de cada salón o spa.",
      ],
      constraint: [
        "En un chat siempre faltan datos. Si no está claro el profesional, el servicio o la sede, el agente debe preguntar en vez de inventar. Además, las reservas pueden reintentarse y los datos de cada negocio van separados.",
        "Confiarle todo eso a las instrucciones del modelo no alcanza. Hacen falta límites firmes en el código sobre cada herramienta y una salida limpia hacia una persona cuando el agente no tiene certeza.",
      ],
      decision: [
        "Cada turno sigue cinco pasos: planear, validar reglas, ejecutar, revisar y responder. Los controles corren antes de tocar nada externo, y una comprobación revisa la respuesta de la herramienta antes de confirmar una cita.",
        "Las reservas son idempotentes y los datos que faltan se marcan como pendientes para preguntar sin inventar. Los límites de herramientas, el paso a una persona, el registro privado y los tokens seguros están en el código.",
        "Migré piezas clave a LangGraph y comparé en paralelo sus respuestas contra la versión anterior antes de cambiar nada. También detecta español de forma automática.",
      ],
      outcome: [
        "Nexi está construido, pero todavía no se ha lanzado al mercado. Su regla central quedó resuelta en código: el agente nunca confirma una reserva sin prueba de la herramienta.",
        "Investigué o planifiqué integraciones con Boulevard, Mindbody/Booker, Meevo, Phorest, Square Appointments, Vagaro, Fresha y GlossGenius. Por ahora siguen siendo planes de integración y no están activas.",
      ],
      decisionQuote:
        "Solo puede decir «reservado» cuando la herramienta prueba que la cita existe.",
      diagram: "agent",
    },
  },
  {
    slug: "astrowest-migration",
    title: "Migración de Astrowest",
    kicker: "Migración de tienda en vivo",
    role: "Ingeniero de software independiente",
    status: "Entregado",
    date: "Sep 2025–jun 2026",
    location: "Nueva York · Remoto",
    url: "https://astrowest.com/",
    tier: 1,
    featured: true,
    summary:
      "Trasladé una tienda activa de DigitalOcean a Google Cloud: unos 900 productos, miles de imágenes, páginas y datos de transacciones, sin pérdida de datos.",
    argument:
      "Mover una tienda mientras sigue atendiendo clientes significa cuidar productos, imágenes y datos sin romper la operación.",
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
        "Mudar de servidor una tienda que ya tiene clientes no es como empezar una desde cero. Astrowest estaba en plena operación, así que tuve que resolver cada fallo cuidando sus datos.",
      problem: [
        "Astrowest necesitaba mover su tienda WordPress y WooCommerce de DigitalOcean a Google Cloud. Había unos 900 productos, miles de imágenes, páginas de clientes y datos de transacciones.",
        "Dentro del mismo trabajo construí un proceso en TypeScript para sincronizar el catálogo e inventario entre WooCommerce y Wayfair, y un servidor de pruebas para medir mejoras de velocidad antes de publicarlas.",
      ],
      constraint: [
        "La tienda atendía clientes reales, así que perder datos no era opción. Los fallos cruzaban el servidor, WordPress, los plugins y los scripts propios.",
        "El grueso de la migración tomó cerca de una semana. Cada problema que aparecía había que diagnosticarlo y arreglarlo en el momento.",
      ],
      decision: [
        "Traté los archivos, la configuración del servidor, las imágenes, las páginas y las transacciones como un solo bloque para que nada se quedara atrás en el cambio.",
        "Las pruebas de velocidad quedaron aisladas en el entorno de pruebas hasta validar que funcionaban. La sincronización con Wayfair corrió en su propio proceso en TypeScript para no mezclarla con la mudanza.",
      ],
      outcome: [
        "La tienda quedó operando en Google Cloud sin pérdida de datos.",
        "El cliente también se quedó con un servidor de pruebas para trabajar la velocidad y una sincronización que le quitó mantenimiento manual al catálogo.",
      ],
      decisionQuote:
        "Productos, imágenes y transacciones tenían que llegar intactos a Google Cloud.",
      diagram: "migration",
    },
  },
  {
    slug: "sonora-red",
    title: "Sonora Red",
    kicker: "Plataforma para música y cine",
    role: "Ingeniero de software",
    status: "Completado",
    date: "Jun 2026",
    url: "https://sonorared.com",
    tier: 1,
    featured: false,
    summary:
      "Una plataforma que conecta a músicos con productoras de cine y televisión en Iberoamérica, con registros separados y revisión controlada del material que suben.",
    argument:
      "Los archivos van a almacenamiento de objetos con descargas firmadas, control de acceso y auditoría de cada revisión.",
    technologies: [
      "Almacenamiento de archivos",
      "Descargas firmadas",
      "Control de acceso",
    ],
  },
  {
    slug: "ticketya",
    title: "Ticketya",
    kicker: "Tesis de grado en equipo",
    role: "Tesis de grado",
    status: "Completado · Defendido",
    date: "Jul 2026",
    tier: 1,
    featured: false,
    summary:
      "Mi tesis de grado, hecha y defendida en equipo: una plataforma de eventos con control de aforo, reservas de cinco minutos, códigos QR únicos y bloqueo de publicación hasta configurar las entradas.",
    argument:
      "La entregamos con toda la documentación: requisitos funcionales, criterios de aceptación, modelos de datos, arquitectura y seguridad.",
    technologies: ["Next.js", "Spring Boot", "Java/JPA", "PostgreSQL", "JWT"],
  },
  {
    slug: "ecuacopia-automation",
    title: "Automatización empresarial",
    kicker: "Automatización interna",
    role: "Pasante de soluciones y líder de soporte L1",
    status: "Entregado",
    date: "Ene–may 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "Escribí un script en Python conectado a sistemas internos de clientes que le ahorró al equipo unas 40 horas de trabajo manual, y diseñé una plataforma interna de licencias con SoftExpert y APIs SOAP.",
    argument:
      "Trabajé dentro de flujos reales con ScannerVision, DocuClass, licencias internas y soporte nivel 1.",
    technologies: ["Python", "SOAP", "SoftExpert", "Procesos empresariales"],
  },
  {
    slug: "pucemprende",
    title: "PUCEmprende",
    kicker: "Frontend y coordinación",
    role: "Líder de frontend",
    status: "Completado",
    date: "May–jul 2025",
    tier: 1,
    featured: false,
    summary:
      "Lideré el frontend adaptable en Vue 3 y los flujos de usuario mientras coordinaba a un equipo de cinco personas trabajando con APIs en Laravel, JWT y CI/CD.",
    argument:
      "Me encargué del frontend y de mantener coordinada la entrega del equipo de cinco personas.",
    technologies: ["Vue 3", "Bootstrap", "Laravel", "APIs REST", "JWT"],
  },
  {
    slug: "sirma",
    title: "SIRMA",
    kicker: "Historias clínicas digitales",
    role: "Líder de arquitectura y desarrollo",
    status: "Completado",
    date: "Mar–jul 2025",
    tier: 1,
    featured: false,
    summary:
      "Sistema de historias clínicas pensado para centros de salud rurales y con pocos recursos, para pasar registros a digital y reducir errores de transcripción.",
    argument:
      "Hecho con Vue 3, NestJS y MySQL, manteniendo los experimentos con Gemini separados del flujo principal de historias.",
    technologies: ["Vue 3", "NestJS", "MySQL", "Experimentos con Gemini"],
  },
  {
    slug: "paws-and-tails",
    title: "Paws & Tails",
    kicker: "Proyecto universitario",
    role: "Proyecto universitario",
    status: "Completado",
    date: "May 2025",
    location: "Quito, Ecuador",
    tier: 1,
    featured: false,
    summary:
      "Proyecto universitario de comercio electrónico con web y aplicación móvil (Vue, C#/.NET y Flutter en Azure), catálogo de productos, caché y pruebas de carga.",
    argument:
      "Un solo catálogo y un backend en C#/.NET para la web en Vue y la aplicación en Flutter.",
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
