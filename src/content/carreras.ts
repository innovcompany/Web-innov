export type Busqueda = {
  id: string;
  title: string;
  area: string;
  seniority: string;
  modality: string;
  summary: string;
  skills: readonly string[];
};

export const busquedas: readonly Busqueda[] = [
  {
    id: "full-stack",
    title: "Desarrollador/a Full Stack",
    area: "Desarrollo",
    seniority: "Semi senior · Senior",
    modality: "Remoto / híbrido",
    summary:
      "Construir productos de punta a punta: interfaces, APIs, datos y despliegue. Nos interesa el criterio para elegir la herramienta correcta, no la cantidad de frameworks en el CV.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "backend",
    title: "Desarrollador/a Backend",
    area: "Desarrollo",
    seniority: "Semi senior · Senior",
    modality: "Remoto",
    summary:
      "Diseñar servicios, integraciones y modelos de datos que sostengan la operación. Trabajamos con distintos lenguajes según el sistema y el contexto del cliente.",
    skills: ["APIs", "Node.js", "Python", ".NET", "SQL", "Docker"],
  },
  {
    id: "frontend",
    title: "Desarrollador/a Frontend",
    area: "Producto",
    seniority: "Junior · Semi senior",
    modality: "Remoto / híbrido",
    summary:
      "Convertir flujos complejos en interfaces claras, rápidas y accesibles. Nos importa el detalle visual y la calidad de la experiencia, no sólo que compile.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Accesibilidad"],
  },
  {
    id: "diseno-producto",
    title: "Diseño UX/UI de producto",
    area: "Producto",
    seniority: "Semi senior",
    modality: "Remoto",
    summary:
      "Investigar, prototipar y dar forma a sistemas visuales coherentes. Buscamos perfiles que puedan conversar con desarrollo y entender las restricciones técnicas.",
    skills: ["Figma", "Sistemas de diseño", "Prototipado", "UX research"],
  },
  {
    id: "qa-producto",
    title: "QA / Analista de producto",
    area: "Calidad",
    seniority: "Junior · Semi senior",
    modality: "Remoto",
    summary:
      "Pensar los casos límite antes de que lleguen a producción, documentar hallazgos y trabajar cerca del equipo de desarrollo para mejorar cada entrega.",
    skills: ["Testing manual", "Automatización", "Documentación", "Detalle"],
  },
] as const;

export const areasPostulacion = [
  ...busquedas.map((busqueda) => ({
    value: busqueda.title,
    label: `${busqueda.area} · ${busqueda.title}`,
  })),
  {
    value: "Otra / Postulación espontánea",
    label: "Otra área / Postulación espontánea",
  },
] as const;

export const procesoSeleccion = [
  {
    title: "Postulación",
    detail:
      "Recibimos tu currículum y el área que te interesa. No necesitás tener todo resuelto para escribirnos.",
  },
  {
    title: "Primera charla",
    detail:
      "Conversamos sobre tu experiencia, tus intereses y el tipo de proyectos en los que te gustaría participar.",
  },
  {
    title: "Instancia técnica",
    detail:
      "Una conversación práctica sobre un problema real, con espacio para preguntar y sin pruebas sorpresa.",
  },
  {
    title: "Propuesta",
    detail:
      "Si hay match, acordamos modalidad, responsabilidades y próximos pasos con claridad.",
  },
] as const;

export const valoresEquipo = [
  "Criterio antes que velocidad",
  "Aprendizaje continuo",
  "Comunicación directa",
  "Autonomía con acompañamiento",
] as const;
