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
    title: "Acompañamos y optimizamos",
    summary: "El sistema sigue evolucionando después del lanzamiento.",
    detail:
      "Medimos cómo se usa, resolvemos incidencias y planificamos mejoras. El objetivo es que la solución siga siendo útil a medida que el negocio cambia.",
    items: ["Monitoreo y soporte", "Mejoras evolutivas", "Documentación actualizada"],
  },
] as const;
