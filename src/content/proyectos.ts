export type ProyectoPreview = "dashboard" | "pipeline" | "portal";

export type Proyecto = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  description: readonly string[];
  demoScope: readonly string[];
  capabilities: readonly string[];
  stack: readonly string[];
  accent: readonly [string, string];
  preview: ProyectoPreview;
  estado: "Demo interna";
};

/**
 * Laboratorio INNOV: demostraciones propias, identificadas como demos.
 * No se publican casos de clientes ni resultados sin autorización expresa.
 */
export const proyectos: readonly Proyecto[] = [
  {
    slug: "panel-de-operaciones",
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
    estado: "Demo interna",
  },
  {
    slug: "flujo-automatizado",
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
    estado: "Demo interna",
  },
  {
    slug: "portal-de-consultas",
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
    estado: "Demo interna",
  },
] as const;

export function getProyecto(slug: string): Proyecto | undefined {
  return proyectos.find((proyecto) => proyecto.slug === slug);
}
