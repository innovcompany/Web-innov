import type { Locale } from "@/lib/i18n";

export type Busqueda = {
  id: string;
  title: string;
  area: string;
  seniority: string;
  modality: string;
  summary: string;
  skills: readonly string[];
  idioma: string;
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
    idioma: "Inglés profesional",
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
    idioma: "Inglés profesional",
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
    idioma: "Inglés profesional",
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
    idioma: "Inglés profesional",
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
    idioma: "Inglés profesional",
  },
  {
    id: "setter-comercial",
    title: "Setter comercial (SDR)",
    area: "Ventas",
    seniority: "Junior · Semi senior",
    modality: "Remoto",
    summary:
      "Prospección y primer contacto con potenciales clientes. Investigás cuentas, generás conversaciones y coordinás reuniones para el equipo comercial.",
    skills: ["Prospección", "CRM", "Comunicación", "Investigación"],
    idioma: "Inglés profesional",
  },
  {
    id: "closer-ventas",
    title: "Closer de ventas",
    area: "Ventas",
    seniority: "Semi senior · Senior",
    modality: "Remoto",
    summary:
      "Tomás las oportunidades calificadas, entendés el problema del cliente y cerrás acuerdos de servicios de software con criterio consultivo.",
    skills: ["Ventas B2B", "Negociación", "CRM", "Propuestas"],
    idioma: "Inglés profesional",
  },
  {
    id: "content-social",
    title: "Content & Social Media",
    area: "Marketing",
    seniority: "Junior · Semi senior",
    modality: "Remoto",
    summary:
      "Producís contenido para redes y canales digitales: ideas, guiones, piezas y calendario editorial alineados a la marca y a los objetivos comerciales.",
    skills: ["Redacción", "Redes sociales", "Edición", "Calendario editorial"],
    idioma: "Inglés profesional",
  },
  {
    id: "soporte-it",
    title: "Soporte IT",
    area: "Operaciones",
    seniority: "Junior · Semi senior",
    modality: "Remoto / híbrido",
    summary:
      "Atendés incidencias, monitoreás sistemas y documentás soluciones. Buscamos alguien que resuelva con método, empatía y buena comunicación.",
    skills: ["Soporte técnico", "Redes", "Sistemas", "Documentación"],
    idioma: "Inglés profesional",
  },
  {
    id: "analista-funcional",
    title: "Analista funcional",
    area: "Producto",
    seniority: "Semi senior · Senior",
    modality: "Remoto",
    summary:
      "Relevás procesos, documentás requerimientos y traducís necesidades de negocio en especificaciones claras para el equipo de desarrollo.",
    skills: ["Relevamiento", "Documentación", "SQL", "Procesos"],
    idioma: "Inglés profesional",
  },
  {
    id: "product-owner",
    title: "Product Owner",
    area: "Producto",
    seniority: "Semi senior · Senior",
    modality: "Remoto",
    summary:
      "Priorizás el roadmap, ordenás el backlog y equilibrás las necesidades del negocio con la capacidad real del equipo.",
    skills: ["Producto", "Scrum", "Stakeholders", "Priorización"],
    idioma: "Inglés profesional",
  },
];

export const busquedasEn: readonly Busqueda[] = [
  {
    id: "full-stack",
    title: "Full Stack Developer",
    area: "Engineering",
    seniority: "Mid · Senior",
    modality: "Remote / hybrid",
    summary:
      "Build products end to end: interfaces, APIs, data and deployment. We care about the judgement to pick the right tool, not the number of frameworks on a CV.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    idioma: "Professional English",
  },
  {
    id: "backend",
    title: "Backend Developer",
    area: "Engineering",
    seniority: "Mid · Senior",
    modality: "Remote",
    summary:
      "Design services, integrations and data models that support operations. We work with different languages depending on the system and the client's context.",
    skills: ["APIs", "Node.js", "Python", ".NET", "SQL", "Docker"],
    idioma: "Professional English",
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    area: "Product",
    seniority: "Junior · Mid",
    modality: "Remote / hybrid",
    summary:
      "Turn complex flows into clear, fast and accessible interfaces. We care about visual detail and experience quality, not just whether it compiles.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Accessibility"],
    idioma: "Professional English",
  },
  {
    id: "diseno-producto",
    title: "Product UX/UI Designer",
    area: "Product",
    seniority: "Mid",
    modality: "Remote",
    summary:
      "Research, prototype and shape coherent visual systems. We look for people who can talk with engineering and understand technical constraints.",
    skills: ["Figma", "Design systems", "Prototyping", "UX research"],
    idioma: "Professional English",
  },
  {
    id: "qa-producto",
    title: "QA / Product Analyst",
    area: "Quality",
    seniority: "Junior · Mid",
    modality: "Remote",
    summary:
      "Think through edge cases before they reach production, document findings and work close to the engineering team to improve every delivery.",
    skills: ["Manual testing", "Automation", "Documentation", "Detail"],
    idioma: "Professional English",
  },
  {
    id: "setter-comercial",
    title: "Sales Setter (SDR)",
    area: "Sales",
    seniority: "Junior · Mid",
    modality: "Remote",
    summary:
      "Prospecting and first contact with potential clients. You research accounts, start conversations and coordinate meetings for the sales team.",
    skills: ["Prospecting", "CRM", "Communication", "Research"],
    idioma: "Professional English",
  },
  {
    id: "closer-ventas",
    title: "Sales Closer",
    area: "Sales",
    seniority: "Mid · Senior",
    modality: "Remote",
    summary:
      "You take qualified opportunities, understand the client's problem and close software services agreements with a consultative approach.",
    skills: ["B2B sales", "Negotiation", "CRM", "Proposals"],
    idioma: "Professional English",
  },
  {
    id: "content-social",
    title: "Content & Social Media",
    area: "Marketing",
    seniority: "Junior · Mid",
    modality: "Remote",
    summary:
      "You produce content for social and digital channels: ideas, scripts, pieces and an editorial calendar aligned with the brand and commercial goals.",
    skills: ["Writing", "Social media", "Editing", "Editorial calendar"],
    idioma: "Professional English",
  },
  {
    id: "soporte-it",
    title: "IT Support",
    area: "Operations",
    seniority: "Junior · Mid",
    modality: "Remote / hybrid",
    summary:
      "You handle incidents, monitor systems and document solutions. We look for someone who solves problems methodically, with empathy and good communication.",
    skills: ["Technical support", "Networking", "Systems", "Documentation"],
    idioma: "Professional English",
  },
  {
    id: "analista-funcional",
    title: "Functional Analyst",
    area: "Product",
    seniority: "Mid · Senior",
    modality: "Remote",
    summary:
      "You map processes, document requirements and translate business needs into clear specifications for the engineering team.",
    skills: ["Discovery", "Documentation", "SQL", "Processes"],
    idioma: "Professional English",
  },
  {
    id: "product-owner",
    title: "Product Owner",
    area: "Product",
    seniority: "Mid · Senior",
    modality: "Remote",
    summary:
      "You prioritize the roadmap, organize the backlog and balance business needs with the team's real capacity.",
    skills: ["Product", "Scrum", "Stakeholders", "Prioritization"],
    idioma: "Professional English",
  },
];

export const busquedasPt: readonly Busqueda[] = [
  {
    id: "setter-comercial",
    title: "Setter de vendas (SDR)",
    area: "Vendas",
    seniority: "Júnior · Pleno",
    modality: "Remoto",
    summary:
      "Prospectar e fazer o primeiro contato com potenciais clientes. Você pesquisa empresas, inicia conversas e agenda reuniões para a equipe comercial.",
    skills: ["Prospecção", "CRM", "Comunicação", "Pesquisa"],
    idioma: "Inglês profissional",
  },
  {
    id: "closer-ventas",
    title: "Closer de vendas",
    area: "Vendas",
    seniority: "Pleno · Sênior",
    modality: "Remoto",
    summary:
      "Conduzir oportunidades qualificadas, entender os desafios do cliente e fechar contratos de serviços de software com uma abordagem consultiva.",
    skills: ["Vendas B2B", "Negociação", "CRM", "Propostas"],
    idioma: "Inglês profissional",
  },
];

export function getBusquedas(locale: Locale = "es"): readonly Busqueda[] {
  const listings = locale === "en" ? busquedasEn : locale === "pt" ? busquedasPt : busquedas;
  return listings.filter(
    (busqueda) =>
      busqueda.id === "setter-comercial" || busqueda.id === "closer-ventas",
  );
}

export function getAreasPostulacion(locale: Locale = "es") {
  const list = getBusquedas(locale);
  return list.map((busqueda) => ({
    value: busqueda.title,
    label: `${busqueda.area} · ${busqueda.title}`,
  }));
}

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

export const procesoSeleccionEn = [
  {
    title: "Application",
    detail:
      "We receive your CV and the area you are interested in. You don't need to have everything figured out to write to us.",
  },
  {
    title: "First conversation",
    detail:
      "We talk about your experience, your interests and the kind of projects you would like to be part of.",
  },
  {
    title: "Technical stage",
    detail:
      "A practical conversation about a real problem, with room to ask questions and no surprise tests.",
  },
  {
    title: "Offer",
    detail:
      "If there is a match, we agree on working mode, responsibilities and next steps clearly.",
  },
] as const;

export const procesoSeleccionPt = [
  {
    title: "Candidatura",
    detail:
      "Recebemos seu currículo e a vaga de seu interesse. Você não precisa ter tudo definido para falar conosco.",
  },
  {
    title: "Primeira conversa",
    detail:
      "Conversamos sobre sua experiência, seus interesses e os projetos dos quais gostaria de participar.",
  },
  {
    title: "Conversa prática",
    detail:
      "Uma conversa sobre situações reais de vendas, com espaço para perguntas e sem testes surpresa.",
  },
  {
    title: "Proposta",
    detail:
      "Se houver compatibilidade, alinhamos modalidade, responsabilidades e próximos passos com clareza.",
  },
] as const;

export const valoresEquipo = [
  "Criterio antes que velocidad",
  "Aprendizaje continuo",
  "Comunicación directa",
  "Autonomía con acompañamiento",
] as const;

export const valoresEquipoEn = [
  "Judgement before speed",
  "Continuous learning",
  "Direct communication",
  "Autonomy with support",
] as const;

export const valoresEquipoPt = [
  "Critério antes da velocidade",
  "Aprendizado contínuo",
  "Comunicação direta",
  "Autonomia com apoio",
] as const;

export function getProcesoSeleccion(locale: Locale = "es") {
  return locale === "en"
    ? procesoSeleccionEn
    : locale === "pt"
      ? procesoSeleccionPt
      : procesoSeleccion;
}

export function getValoresEquipo(locale: Locale = "es") {
  return locale === "en"
    ? valoresEquipoEn
    : locale === "pt"
      ? valoresEquipoPt
      : valoresEquipo;
}
