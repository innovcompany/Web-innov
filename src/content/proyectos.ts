import type { Locale } from "@/lib/i18n";

export type ProyectoPreview = "dashboard" | "pipeline" | "portal";

/** `propio` = producto propio de INNOV; `demo` = demostración con datos ficticios. */
export type ProyectoEstado = "propio" | "demo";

export type Proyecto = {
  /** Slug español (URL en la raíz). */
  slug: string;
  /** Slug inglés (URL bajo `/en`). */
  slugEn: string;
  title: string;
  kicker: string;
  summary: string;
  description: readonly string[];
  demoScope: readonly string[];
  capabilities: readonly string[];
  stack: readonly string[];
  accent: readonly [string, string];
  preview: ProyectoPreview;
  estado: ProyectoEstado;
  datos: "reales" | "ficticios";
};

/**
 * Proyectos propios y demostraciones internas.
 * No se publican nombres, datos ni capturas de clientes sin autorización.
 */
export const proyectos: readonly Proyecto[] = [
  {
    slug: "innov-core",
    slugEn: "innov-core",
    title: "INNOV Core",
    kicker: "Sistema interno de administración · Proyecto propio",
    summary:
      "Sistema interno desarrollado para organizar la gestión de INNOV y acompañar la evolución de nuestra propia operación.",
    description: [
      "INNOV Core es el sistema interno de administración de INNOV. Lo desarrollamos para responder a necesidades propias y mantener la gestión de nuestro trabajo en un entorno diseñado para nuestra forma de operar.",
      "Es un producto propio en evolución: una muestra de cómo abordamos un sistema a medida desde un problema concreto y lo acompañamos a medida que cambian las necesidades.",
    ],
    demoScope: [
      "Gestión interna de INNOV",
      "Organización de la operación",
      "Solución diseñada a medida",
      "Evolución continua del producto",
    ],
    capabilities: ["Gestión interna", "Sistema a medida", "Evolución continua"],
    stack: [],
    accent: ["#E6C64C", "#E58B35"],
    preview: "dashboard",
    estado: "propio",
    datos: "ficticios",
  },
  {
    slug: "portal-inmobiliario",
    slugEn: "real-estate-portal",
    title: "Portal Inmobiliario",
    kicker: "Proyecto propio · Plataforma web",
    summary:
      "Plataforma inmobiliaria propia para presentar propiedades y facilitar su consulta desde una experiencia web clara.",
    description: [
      "Un producto propio de INNOV que lleva la oferta inmobiliaria a una plataforma digital y organiza la información para que las personas puedan recorrerla con claridad.",
      "El proyecto nos permite trabajar una experiencia web enfocada en la presentación y consulta de propiedades. Su ficha pública evita exponer información privada de terceros.",
    ],
    demoScope: [
      "Presentación digital de propiedades",
      "Información organizada para su consulta",
      "Experiencia web adaptable",
      "Producto propio en evolución",
    ],
    capabilities: ["Plataforma inmobiliaria", "Presentación de propiedades", "Experiencia web"],
    stack: [],
    accent: ["#E58B35", "#C92328"],
    preview: "portal",
    estado: "propio",
    datos: "ficticios",
  },
  {
    slug: "panel-de-operaciones",
    slugEn: "operations-dashboard",
    title: "Panel de operaciones",
    kicker: "Demo · Sistema de gestión",
    summary:
      "Un tablero operativo para seguir el estado de pedidos, equipos y tiempos de respuesta en una sola pantalla.",
    description: [
      "Esta demo explora cómo se organiza la información cuando la operación diaria depende de muchos datos dispersos. El objetivo es que cualquier persona del equipo encuentre el estado de un pedido en segundos.",
      "El panel combina una vista general de indicadores con listas filtrables y detalle por registro. Está construido como prototipo funcional con datos ficticios, para mostrar el enfoque de diseño y la lógica de interacción.",
    ],
    demoScope: [
      "Vista general con indicadores clave",
      "Listado filtrable por estado y responsable",
      "Detalle de registro con historial de cambios",
      "Diseño responsive para escritorio y móvil",
    ],
    capabilities: ["Modelado de datos", "Estados y permisos", "Interfaces operativas"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    accent: ["#E6C64C", "#E58B35"],
    preview: "dashboard",
    estado: "demo",
    datos: "ficticios",
  },
  {
    slug: "flujo-automatizado",
    slugEn: "automated-workflow",
    title: "Flujo automatizado",
    kicker: "Demo · Automatización",
    summary:
      "Un proceso que recibe una solicitud, la valida, notifica al responsable y registra cada paso sin intervención manual.",
    description: [
      "La demo modela un flujo de trabajo real: entra una solicitud por un formulario, se valida contra reglas de negocio, se asigna a un responsable y se notifica por el canal correspondiente. Cada ejecución queda registrada.",
      "El interés está en la orquestación: qué ocurre cuando un paso falla, cómo se reintenta y cómo se observa el estado del proceso. Los datos que se ven son ficticios.",
    ],
    demoScope: [
      "Recepción y validación de solicitudes",
      "Asignación automática por reglas",
      "Notificaciones y registro de eventos",
      "Panel de seguimiento de ejecuciones",
    ],
    capabilities: ["Orquestación", "Integración de APIs", "Observabilidad"],
    stack: ["Node.js", "Webhooks", "Zod", "PostgreSQL"],
    accent: ["#E58B35", "#C92328"],
    preview: "pipeline",
    estado: "demo",
    datos: "ficticios",
  },
  {
    slug: "portal-de-consultas",
    slugEn: "inquiry-portal",
    title: "Portal de consultas",
    kicker: "Demo · Experiencia web",
    summary:
      "Un portal con formulario validado, seguimiento de consultas y un backoffice protegido para el equipo.",
    description: [
      "Esta demo reúne el recorrido completo de una consulta: la persona completa un formulario con validaciones claras, recibe una confirmación y el equipo la gestiona desde un panel privado con estados y búsqueda.",
      "Es la misma arquitectura que utiliza este sitio para recibir consultas, adaptada como demostración. No contiene datos de terceros.",
    ],
    demoScope: [
      "Formulario con validación en cliente y servidor",
      "Confirmación con número de referencia",
      "Backoffice con filtros y estados",
      "Protección de rutas administrativas",
    ],
    capabilities: ["Formularios", "Persistencia", "Seguridad"],
    stack: ["Next.js", "Server Actions", "Zod", "Tailwind CSS"],
    accent: ["#C92328", "#E6C64C"],
    preview: "portal",
    estado: "demo",
    datos: "ficticios",
  },
];

export const proyectosEn: readonly Proyecto[] = [
  {
    ...proyectos[0]!,
    title: "INNOV Core",
    kicker: "Internal management system · Own product",
    summary:
      "Internal system developed to organize INNOV's management and support the evolution of our own operations.",
    description: [
      "INNOV Core is INNOV's internal management system. We developed it to address our own needs and manage our work in an environment designed around the way we operate.",
      "It is an evolving product of our own: an example of how we approach custom systems, starting from a concrete problem and supporting the solution as needs change.",
    ],
    demoScope: [
      "INNOV's internal management",
      "Operational organization",
      "A purpose-built solution",
      "Continuous product evolution",
    ],
    capabilities: ["Internal management", "Custom system", "Continuous evolution"],
  },
  {
    ...proyectos[1]!,
    title: "Real Estate Portal",
    kicker: "Own product · Web platform",
    summary:
      "An INNOV-owned real estate platform for presenting properties and making them easy to explore through a clear web experience.",
    description: [
      "An INNOV-owned product that brings real estate listings to a digital platform and organizes information so people can explore it clearly.",
      "The project lets us shape a web experience focused on presenting and exploring properties. Its public case page does not expose third-party private information.",
    ],
    demoScope: [
      "Digital property presentation",
      "Information organized for browsing",
      "Responsive web experience",
      "An evolving product of our own",
    ],
    capabilities: ["Real estate platform", "Property presentation", "Web experience"],
  },
  {
    ...proyectos[2]!,
    title: "Operations dashboard",
    kicker: "Demo · Management system",
    summary:
      "An operations board to track the status of orders, teams and response times on a single screen.",
    description: [
      "This demo explores how information is organized when daily operations depend on many scattered data points. The goal is for anyone on the team to find the status of an order in seconds.",
      "The dashboard combines an overview of indicators with filterable lists and per-record detail. It is built as a functional prototype with fictional data, to show the design approach and interaction logic.",
    ],
    demoScope: [
      "Overview with key indicators",
      "List filterable by status and owner",
      "Record detail with change history",
      "Responsive design for desktop and mobile",
    ],
    capabilities: ["Data modeling", "States and permissions", "Operational interfaces"],
  },
  {
    ...proyectos[3]!,
    title: "Automated workflow",
    kicker: "Demo · Automation",
    summary:
      "A process that receives a request, validates it, notifies the owner and logs every step without manual intervention.",
    description: [
      "The demo models a real workflow: a request arrives through a form, is validated against business rules, is assigned to an owner and is notified through the right channel. Every execution is logged.",
      "The interesting part is the orchestration: what happens when a step fails, how it is retried and how the process status is observed. The data shown is fictional.",
    ],
    demoScope: [
      "Request intake and validation",
      "Automatic assignment by rules",
      "Notifications and event logging",
      "Execution tracking dashboard",
    ],
    capabilities: ["Orchestration", "API integration", "Observability"],
  },
  {
    ...proyectos[4]!,
    title: "Inquiry portal",
    kicker: "Demo · Web experience",
    summary:
      "A portal with a validated form, inquiry tracking and a protected back office for the team.",
    description: [
      "This demo covers the full lifecycle of an inquiry: the person fills out a form with clear validations, receives a confirmation and the team manages it from a private panel with statuses and search.",
      "It is the same architecture this site uses to receive inquiries, adapted as a demonstration. It contains no third-party data.",
    ],
    demoScope: [
      "Form with client- and server-side validation",
      "Confirmation with reference number",
      "Back office with filters and statuses",
      "Protection of admin routes",
    ],
    capabilities: ["Forms", "Persistence", "Security"],
  },
];

export function getProyectos(locale: Locale = "es"): readonly Proyecto[] {
  return locale === "en" ? proyectosEn : proyectos;
}

/** Busca por slug del idioma indicado. */
export function getProyecto(
  locale: Locale,
  slug: string,
): Proyecto | undefined {
  const list = getProyectos(locale);
  return list.find((proyecto) =>
    locale === "en" ? proyecto.slugEn === slug : proyecto.slug === slug,
  );
}

/** Busca por identificador canónico español (útil en el selector de idioma). */
export function getProyectoBySlugEs(slug: string): Proyecto | undefined {
  return proyectos.find((proyecto) => proyecto.slug === slug);
}

export function estadoLabel(locale: Locale, estado: ProyectoEstado): string {
  if (estado === "propio") return locale === "en" ? "Own project" : "Proyecto propio";
  return locale === "en" ? "Internal demo" : "Demo interna";
}

export function tipoLabel(locale: Locale, estado: ProyectoEstado): string {
  return estado === "propio"
    ? locale === "en"
      ? "Own product"
      : "Producto propio"
    : locale === "en"
      ? "Internal demo"
      : "Demo interna";
}

export function datosLabel(
  locale: Locale,
  datos: Proyecto["datos"],
): string {
  if (datos === "reales") return locale === "en" ? "Real" : "Reales";
  return locale === "en" ? "Fictional" : "Ficticios";
}
