import type { Locale } from "@/lib/i18n";

export type PasoProceso = {
  index: string;
  title: string;
  summary: string;
  detail: string;
  items: readonly string[];
};

export const proceso: readonly PasoProceso[] = [
  {
    index: "01",
    title: "Conocemos tu negocio",
    summary: "Entendemos el contexto antes de hablar de tecnología.",
    detail:
      "Relevamos cómo funciona la organización, quiénes intervienen y qué objetivos persigue el proyecto. Sin este paso, cualquier solución es una suposición.",
    items: ["Reuniones de relevamiento", "Mapa de actores y procesos", "Objetivos y restricciones"],
  },
  {
    index: "02",
    title: "Analizamos tus necesidades",
    summary: "Convertimos problemas en un alcance concreto.",
    detail:
      "Ordenamos requerimientos, detectamos riesgos y priorizamos. Definimos qué se construye primero y qué criterios determinan que está bien resuelto.",
    items: ["Definición de alcance", "Priorización por impacto", "Criterios de aceptación"],
  },
  {
    index: "03",
    title: "Diseñamos la solución",
    summary: "Arquitectura, experiencia y sistema visual.",
    detail:
      "Diseñamos la estructura técnica y la interfaz en conjunto. Prototipamos las pantallas clave para validar el flujo antes de escribir código de producción.",
    items: ["Arquitectura técnica", "Prototipos de interfaz", "Validación con el cliente"],
  },
  {
    index: "04",
    title: "Desarrollamos e implementamos",
    summary: "Código cuidado, entregas visibles y puesta en producción.",
    detail:
      "Construimos en ciclos cortos, con revisiones y entornos de prueba. Cada entrega se valida y se documenta antes de avanzar a producción.",
    items: ["Desarrollo iterativo", "Pruebas y revisión de código", "Despliegue controlado"],
  },
  {
    index: "05",
    title: "Acompañamos y damos soporte",
    summary: "El sistema sigue evolucionando después del lanzamiento.",
    detail:
      "Medimos cómo se usa, resolvemos incidencias y planificamos mejoras con un plan de soporte mensual. El objetivo es que la solución siga siendo útil y confiable a medida que el negocio cambia.",
    items: ["Soporte técnico mensual", "Monitoreo y mejoras evolutivas", "Documentación actualizada"],
  },
];

export const procesoEn: readonly PasoProceso[] = [
  {
    index: "01",
    title: "We get to know your business",
    summary: "We understand the context before talking about technology.",
    detail:
      "We map how the organization works, who is involved and what goals the project pursues. Without this step, any solution is a guess.",
    items: ["Discovery meetings", "Map of actors and processes", "Goals and constraints"],
  },
  {
    index: "02",
    title: "We analyze your needs",
    summary: "We turn problems into a concrete scope.",
    detail:
      "We organize requirements, identify risks and prioritize. We define what gets built first and which criteria determine that it is well solved.",
    items: ["Scope definition", "Impact-based prioritization", "Acceptance criteria"],
  },
  {
    index: "03",
    title: "We design the solution",
    summary: "Architecture, experience and visual system.",
    detail:
      "We design the technical structure and the interface together. We prototype the key screens to validate the flow before writing production code.",
    items: ["Technical architecture", "Interface prototypes", "Validation with the client"],
  },
  {
    index: "04",
    title: "We build and implement",
    summary: "Careful code, visible deliveries and production release.",
    detail:
      "We build in short cycles, with reviews and test environments. Every delivery is validated and documented before moving to production.",
    items: ["Iterative development", "Testing and code review", "Controlled deployment"],
  },
  {
    index: "05",
    title: "We support and evolve it",
    summary: "The system keeps evolving after launch.",
    detail:
      "We measure how it is used, resolve incidents and plan improvements with a monthly support plan. The goal is for the solution to remain useful and reliable as the business changes.",
    items: ["Monthly technical support", "Monitoring and evolutionary improvements", "Up-to-date documentation"],
  },
];

export function getProceso(locale: Locale = "es"): readonly PasoProceso[] {
  return locale === "en" ? procesoEn : proceso;
}
