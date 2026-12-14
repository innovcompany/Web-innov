import { localeHref, type Locale } from "@/lib/i18n";

export type ServicioIconKey =
  | "code"
  | "layers"
  | "workflow"
  | "plug"
  | "git"
  | "shield"
  | "compass";

export type Servicio = {
  /** Identificador estable, independiente del idioma. */
  id: string;
  /** Slug visible en la URL del idioma correspondiente. */
  slug: string;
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
    slug: "desarrollo-web",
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
    slug: "sistemas-a-medida",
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
    slug: "automatizaciones",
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
    slug: "integraciones",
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
    slug: "open-source",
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
    slug: "mantenimiento-soporte",
    index: "06",
    title: "Soporte técnico y evolución",
    short:
      "Un equipo técnico disponible todos los meses, con tiempos de respuesta acordados.",
    description:
      "El soporte no es un extra: es lo que mantiene el sistema confiable en el tiempo. Ofrecemos planes mensuales con monitoreo, actualizaciones de seguridad, respaldos, atención de incidencias y horas para mejoras evolutivas. Cada intervención queda registrada y cada mes revisamos prioridades con vos.",
    entregables: [
      "Monitoreo y alertas",
      "Actualizaciones de seguridad",
      "Respaldos y recuperación",
      "Horas mensuales para mejoras",
    ],
    stack: ["Monitoreo", "Backups", "Seguridad", "SLA"],
    icon: "shield",
  },
  {
    id: "consultoria-tecnologica",
    slug: "consultoria-tecnologica",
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

export const serviciosEn: readonly Servicio[] = [
  {
    id: "desarrollo-web",
    slug: "web-development",
    index: "01",
    title: "Web development",
    short: "Fast, accessible websites and platforms, designed to fit.",
    description:
      "We build corporate sites, landing pages and web applications focused on performance, accessibility and a distinct visual identity. Every interface is designed from scratch: no templates, no generic components, and an architecture that scales.",
    entregables: [
      "Interface design and visual system",
      "Development with Next.js and React",
      "Performance optimization and technical SEO",
      "Launch and production rollout",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    icon: "code",
  },
  {
    id: "sistemas-a-medida",
    slug: "custom-systems",
    index: "02",
    title: "Custom management systems",
    short: "Dashboards, back offices and internal tools that bring order to operations.",
    description:
      "We design systems that adapt to how your company works, not the other way around. We model processes, roles and permissions so information is available where it is needed, with traceability and clear reporting.",
    entregables: [
      "Process and data discovery",
      "User, role and permission model",
      "Operational dashboards and reports",
      "Training and documentation",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Zod"],
    icon: "layers",
  },
  {
    id: "automatizaciones",
    slug: "automation",
    index: "03",
    title: "Automation",
    short: "Fewer repetitive tasks, more time to decide.",
    description:
      "We identify manual tasks and turn them into automated flows: document generation, data synchronization, notifications and scheduled processes. Every automation is monitored so it never becomes a black box.",
    entregables: [
      "Process map and automation points",
      "Integrations with existing tools",
      "Alerts and execution monitoring",
      "Documentation for every flow",
    ],
    stack: ["Node.js", "REST APIs", "Webhooks", "Cron"],
    icon: "workflow",
  },
  {
    id: "integraciones",
    slug: "integrations",
    index: "04",
    title: "Technology integrations",
    short: "Systems that talk to each other and data that flows without friction.",
    description:
      "We connect platforms that currently work in isolation: ERPs, CRMs, payment gateways, messaging and external services. Integrations are designed with error handling, retries and explicit data contracts.",
    entregables: [
      "Contract and data flow design",
      "API and webhook integration",
      "Synchronization and reconciliation",
      "Observability and alerts",
    ],
    stack: ["REST", "GraphQL", "Webhooks", "OAuth"],
    icon: "plug",
  },
  {
    id: "open-source",
    slug: "open-source",
    index: "05",
    title: "Open Source solutions",
    short: "Open technology, implemented with professional judgement.",
    description:
      "We implement, customize and maintain open source tools when they offer a real advantage: less vendor lock-in, data control and the ability to adapt. We evaluate every option before recommending it.",
    entregables: [
      "Evaluation of alternatives",
      "Deployment and infrastructure",
      "Customization and module development",
      "Support and updates",
    ],
    stack: ["Linux", "Docker", "PostgreSQL", "Git"],
    icon: "git",
  },
  {
    id: "mantenimiento-soporte",
    slug: "technical-support",
    index: "06",
    title: "Technical support and evolution",
    short: "A technical team available every month, with agreed response times.",
    description:
      "Support is not an add-on: it is what keeps a system reliable over time. We offer monthly plans with monitoring, security updates, backups, incident handling and hours for evolutionary improvements. Every intervention is logged and we review priorities with you each month.",
    entregables: [
      "Monitoring and alerts",
      "Security updates",
      "Backups and recovery",
      "Monthly hours for improvements",
    ],
    stack: ["Monitoring", "Backups", "Security", "SLA"],
    icon: "shield",
  },
  {
    id: "consultoria-tecnologica",
    slug: "technology-consulting",
    index: "07",
    title: "Technology consulting",
    short: "Technical decisions aligned with business goals.",
    description:
      "We support architecture decisions, stack selection and project planning. We audit what exists, surface risks and build a realistic roadmap, prioritizing impact and sustainability.",
    entregables: [
      "Technical audit",
      "Diagnosis and risks",
      "Prioritized roadmap",
      "Execution support",
    ],
    stack: ["Architecture", "Audit", "Roadmap", "Team"],
    icon: "compass",
  },
] as const;

const serviciosPtText: ReadonlyArray<
  Omit<Servicio, "id" | "index" | "icon" | "stack">
> = [
  {
    slug: "desenvolvimento-web",
    title: "Desenvolvimento web",
    short: "Sites e plataformas rápidos, acessíveis e feitos sob medida.",
    description:
      "Desenvolvemos sites corporativos, páginas de campanha e aplicações web com foco em desempenho, acessibilidade e identidade visual própria. Cada interface é criada do zero, com arquitetura preparada para crescer.",
    entregables: [
      "Design de interface e sistema visual",
      "Desenvolvimento com Next.js e React",
      "Otimização de desempenho e SEO técnico",
      "Publicação e entrada em produção",
    ],
  },
  {
    slug: "sistemas-personalizados",
    title: "Sistemas de gestão sob medida",
    short: "Painéis, backoffices e ferramentas internas para organizar a operação.",
    description:
      "Projetamos sistemas que se adaptam à forma como sua empresa trabalha. Modelamos processos, funções e permissões para disponibilizar informações com rastreabilidade e relatórios claros.",
    entregables: [
      "Levantamento de processos e dados",
      "Modelo de usuários, funções e permissões",
      "Painéis operacionais e relatórios",
      "Treinamento e documentação",
    ],
  },
  {
    slug: "automacao",
    title: "Automação",
    short: "Menos tarefas repetitivas, mais tempo para decidir.",
    description:
      "Identificamos tarefas manuais e as transformamos em fluxos automáticos: geração de documentos, sincronização de dados, notificações e processos programados. Cada automação é monitorada.",
    entregables: [
      "Mapeamento de processos e oportunidades",
      "Integrações com ferramentas existentes",
      "Alertas e monitoramento de execuções",
      "Documentação de cada fluxo",
    ],
  },
  {
    slug: "integracoes",
    title: "Integrações tecnológicas",
    short: "Sistemas conectados e dados fluindo sem atritos.",
    description:
      "Conectamos plataformas que hoje trabalham isoladas: ERPs, CRMs, meios de pagamento, mensageria e serviços externos. Planejamos tratamento de erros, novas tentativas e contratos de dados explícitos.",
    entregables: [
      "Desenho de contratos e fluxos de dados",
      "Integração de APIs e webhooks",
      "Sincronização e reconciliação",
      "Observabilidade e alertas",
    ],
  },
  {
    slug: "codigo-aberto",
    title: "Soluções de código aberto",
    short: "Tecnologia aberta, implementada com critério profissional.",
    description:
      "Implementamos, personalizamos e mantemos ferramentas de código aberto quando oferecem vantagens reais: menor dependência de fornecedores, controle dos dados e flexibilidade.",
    entregables: [
      "Avaliação de alternativas",
      "Implantação e infraestrutura",
      "Personalização e desenvolvimento de módulos",
      "Suporte e atualizações",
    ],
  },
  {
    slug: "suporte-tecnico",
    title: "Suporte técnico e evolução",
    short: "Uma equipe técnica disponível todos os meses, com prazos de resposta acordados.",
    description:
      "O suporte mantém o sistema confiável ao longo do tempo. Oferecemos planos mensais com monitoramento, atualizações de segurança, backups, atendimento de incidentes e horas para melhorias contínuas.",
    entregables: [
      "Monitoramento e alertas",
      "Atualizações de segurança",
      "Backups e recuperação",
      "Horas mensais para melhorias",
    ],
  },
  {
    slug: "consultoria-tecnologica",
    title: "Consultoria tecnológica",
    short: "Decisões técnicas alinhadas aos objetivos do negócio.",
    description:
      "Apoiamos decisões de arquitetura, escolha de tecnologias e planejamento. Avaliamos o cenário atual, identificamos riscos e elaboramos um roteiro realista, priorizando impacto e sustentabilidade.",
    entregables: [
      "Auditoria técnica",
      "Diagnóstico e riscos",
      "Roteiro priorizado",
      "Acompanhamento da execução",
    ],
  },
];

export const serviciosPt: readonly Servicio[] = servicios.map(
  (service, index) => ({
    ...service,
    ...serviciosPtText[index],
    stack: service.stack,
  }),
);

export function getServicios(locale: Locale = "es"): readonly Servicio[] {
  return locale === "en" ? serviciosEn : locale === "pt" ? serviciosPt : servicios;
}

export function getServicio(
  locale: Locale,
  id: string,
): Servicio | undefined {
  return getServicios(locale).find((servicio) => servicio.id === id);
}

export function getServicioBySlug(
  locale: Locale,
  slug: string,
): Servicio | undefined {
  return getServicios(locale).find((servicio) => servicio.slug === slug);
}

/** Href localizado al detalle del servicio. */
export function servicioHref(locale: Locale, servicio: Servicio): string {
  return localeHref(locale, `/servicios/${servicio.id}`);
}

export function getServicioOptions(locale: Locale = "es") {
  const other =
    locale === "en"
      ? { value: "otro", label: "Other / not defined yet" }
      : locale === "pt"
        ? { value: "otro", label: "Outro / ainda não definido" }
        : { value: "otro", label: "Otro / no lo tengo definido todavía" };

  return [
    ...getServicios(locale).map((servicio) => ({
      value: servicio.id,
      label: servicio.title,
    })),
    other,
  ];
}
