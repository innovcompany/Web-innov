export type ServicioIconKey =
  | "code"
  | "layers"
  | "workflow"
  | "plug"
  | "git"
  | "shield"
  | "compass";

export type Servicio = {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string;
  entregables: readonly string[];
  stack: readonly string[];
  icon: ServicioIconKey;
};

export const servicios: readonly Servicio[] = [
  {
    id: "desarrollo-web",
    index: "01",
    title: "Desarrollo web",
    short: "Sitios y plataformas rápidas, accesibles y diseñadas a medida.",
    description:
      "Construimos sitios corporativos, landings y aplicaciones web con foco en performance, accesibilidad y una identidad visual propia. Cada interfaz se diseña desde cero: sin plantillas, sin componentes genéricos y con una arquitectura que escala.",
    entregables: [
      "Diseño de interfaz y sistema visual",
      "Desarrollo con Next.js y React",
      "Optimización de performance y SEO técnico",
      "Publicación y puesta en producción",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    icon: "code",
  },
  {
    id: "sistemas-a-medida",
    index: "02",
    title: "Sistemas de gestión a medida",
    short: "Paneles, backoffices y herramientas internas que ordenan la operación.",
    description:
      "Diseñamos sistemas que se adaptan a cómo trabaja tu empresa, no al revés. Modelamos procesos, roles y permisos para que la información esté disponible donde se necesita, con trazabilidad y reportes claros.",
    entregables: [
      "Relevamiento de procesos y datos",
      "Modelo de usuarios, roles y permisos",
      "Paneles operativos y reportes",
      "Capacitación y documentación",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Zod"],
    icon: "layers",
  },
  {
    id: "automatizaciones",
    index: "03",
    title: "Automatizaciones",
    short: "Menos tareas repetitivas, más tiempo para decidir.",
    description:
      "Identificamos tareas manuales y las convertimos en flujos automáticos: generación de documentos, sincronización de datos, notificaciones y procesos programados. Cada automatización se monitorea para que no se vuelva una caja negra.",
    entregables: [
      "Mapa de procesos y puntos de automatización",
      "Integraciones con las herramientas existentes",
      "Alertas y monitoreo de ejecuciones",
      "Documentación de cada flujo",
    ],
    stack: ["Node.js", "APIs REST", "Webhooks", "Cron"],
    icon: "workflow",
  },
  {
    id: "integraciones",
    index: "04",
    title: "Integraciones tecnológicas",
    short: "Sistemas que se hablan entre sí y datos que fluyen sin fricción.",
    description:
      "Conectamos plataformas que hoy trabajan aisladas: ERPs, CRMs, pasarelas de pago, mensajería y servicios externos. Diseñamos las integraciones con manejo de errores, reintentos y contratos de datos explícitos.",
    entregables: [
      "Diseño de contratos y flujos de datos",
      "Integración de APIs y webhooks",
      "Sincronización y reconciliación",
      "Observabilidad y alertas",
    ],
    stack: ["REST", "GraphQL", "Webhooks", "OAuth"],
    icon: "plug",
  },
  {
    id: "open-source",
    index: "05",
    title: "Soluciones Open Source",
    short: "Tecnología libre, implementada con criterio profesional.",
    description:
      "Implementamos, personalizamos y mantenemos herramientas open source cuando representan una ventaja real: menor dependencia de proveedores, control del dato y capacidad de adaptación. Evaluamos cada opción antes de recomendar.",
    entregables: [
      "Evaluación de alternativas",
      "Despliegue e infraestructura",
      "Personalización y desarrollo de módulos",
      "Soporte y actualizaciones",
    ],
    stack: ["Linux", "Docker", "PostgreSQL", "Git"],
    icon: "git",
  },
  {
    id: "mantenimiento-soporte",
    index: "06",
    title: "Mantenimiento y soporte",
    short: "Acompañamiento continuo para que el sistema siga funcionando.",
    description:
      "Un desarrollo no termina cuando se publica. Nos ocupamos de actualizaciones, monitoreo, respaldos y mejoras evolutivas, con tiempos de respuesta acordados y un registro claro de cada intervención.",
    entregables: [
      "Monitoreo y alertas",
      "Actualizaciones de seguridad",
      "Respaldos y recuperación",
      "Mejoras evolutivas planificadas",
    ],
    stack: ["CI/CD", "Monitoreo", "Backups", "Seguridad"],
    icon: "shield",
  },
  {
    id: "consultoria-tecnologica",
    index: "07",
    title: "Consultoría tecnológica",
    short: "Decisiones técnicas alineadas con los objetivos del negocio.",
    description:
      "Acompañamos decisiones de arquitectura, elección de stack y planificación de proyectos. Auditamos lo existente, detectamos riesgos y armamos una hoja de ruta realista, priorizando impacto y sostenibilidad.",
    entregables: [
      "Auditoría técnica",
      "Diagnóstico y riesgos",
      "Hoja de ruta priorizada",
      "Acompañamiento en la ejecución",
    ],
    stack: ["Arquitectura", "Auditoría", "Roadmap", "Equipo"],
    icon: "compass",
  },
] as const;

export const servicioOptions = [
  ...servicios.map((servicio) => ({
    value: servicio.id,
    label: servicio.title,
  })),
  { value: "otro", label: "Otro / no lo tengo definido todavía" },
] as const;
