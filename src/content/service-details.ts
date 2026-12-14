import type { Locale } from "@/lib/i18n";
import { getServicios } from "@/content/servicios";

export type ServiceDetail = {
  hero: string;
  description: string;
  problems: readonly string[];
  benefits: readonly string[];
  included: readonly string[];
  scope: readonly string[];
  deliverables: readonly string[];
  process: readonly string[];
  technologies: readonly string[];
  faqs: ReadonlyArray<{ question: string; answer: string }>;
};

export const serviceDetails: Readonly<Record<string, ServiceDetail>> = {
  "desarrollo-web": {
    hero: "Interfaces profesionales, rápidas y construidas para convertir.",
    description:
      "Creamos sitios corporativos, landing pages y experiencias digitales a medida. La solución se diseña alrededor del mensaje comercial, las necesidades de contenido y los objetivos de conversión.",
    problems: [
      "Una presencia web desactualizada no explica claramente qué ofrece la empresa.",
      "Una plantilla limita la identidad, el contenido y la evolución del sitio.",
      "Problemas de velocidad, accesibilidad o SEO afectan la confianza y el alcance.",
    ],
    benefits: [
      "Una experiencia clara y consistente en computadora, tablet y móvil.",
      "Contenido organizado para que la propuesta de valor se entienda rápido.",
      "Base técnica preparada para rendimiento, SEO y futuras integraciones.",
    ],
    included: [
      "Arquitectura de información y recorrido de usuario",
      "Diseño responsive y sistema visual",
      "Desarrollo frontend y configuración técnica",
      "Integraciones necesarias y pruebas de calidad",
    ],
    scope: [
      "Sitios institucionales y corporativos",
      "Páginas comerciales y landing pages",
      "Experiencias digitales personalizadas",
      "Contenido multisección y formularios",
    ],
    deliverables: [
      "Interfaz responsive",
      "Código fuente y documentación",
      "Configuración SEO técnico",
      "Checklist de publicación",
    ],
    process: [
      "Definir objetivos, audiencia y contenido.",
      "Diseñar estructura, recorridos y sistema visual.",
      "Desarrollar, probar y optimizar.",
      "Publicar y dejar criterios de mantenimiento.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO técnico"],
    faqs: [
      {
        question: "¿Trabajan con una plantilla existente?",
        answer:
          "Cuando el proyecto ya tiene una base válida, podemos evaluarla. Si limita la experiencia o la evolución, proponemos una implementación a medida.",
      },
      {
        question: "¿Incluye el contenido?",
        answer:
          "El alcance de redacción y producción de contenido se define según el proyecto. Podemos estructurar el contenido y colaborar en su preparación.",
      },
      {
        question: "¿Cómo se define el plazo?",
        answer:
          "Depende del alcance, la cantidad de páginas, el contenido disponible y las integraciones. Se acuerda después del relevamiento.",
      },
    ],
  },
  "sistemas-a-medida": {
    hero: "Un sistema que refleja cómo trabaja tu empresa.",
    description:
      "Diseñamos plataformas administrativas, paneles de control y sistemas multiusuario adaptados a procesos concretos. La prioridad es reducir tareas dispersas y hacer visible el estado de la operación.",
    problems: [
      "Información repartida entre planillas, mensajes y herramientas desconectadas.",
      "Procesos que dependen de memoria o de una sola persona.",
      "Dificultad para controlar responsables, estados y cambios.",
    ],
    benefits: [
      "Información centralizada y más fácil de consultar.",
      "Flujos coherentes con los roles y responsabilidades reales.",
      "Una base que puede crecer con nuevas operaciones y módulos.",
    ],
    included: [
      "Relevamiento de procesos y datos",
      "Modelo de usuarios, roles y permisos",
      "Pantallas operativas y paneles",
      "Pruebas, documentación y puesta en marcha",
    ],
    scope: [
      "Gestión administrativa y de clientes",
      "Paneles de control",
      "Procesos internos y aprobaciones",
      "Herramientas multiusuario",
    ],
    deliverables: [
      "Modelo funcional del sistema",
      "Interfaz y flujo de trabajo",
      "Accesos y permisos definidos",
      "Documentación de operación",
    ],
    process: [
      "Mapear procesos, datos y roles.",
      "Priorizar módulos y reglas de negocio.",
      "Construir iteraciones con validaciones.",
      "Implementar, capacitar y acompañar.",
    ],
    technologies: ["Next.js", "TypeScript", "APIs", "PostgreSQL", "Zod"],
    faqs: [
      {
        question: "¿Puede reemplazar una planilla?",
        answer:
          "Sí. Primero evaluamos qué datos, reglas y controles necesita el proceso para decidir si una aplicación a medida aporta ventajas.",
      },
      {
        question: "¿El sistema puede tener distintos usuarios?",
        answer:
          "Sí, si el alcance lo requiere. Se definen roles, permisos y reglas de acceso según el proyecto.",
      },
      {
        question: "¿Qué ocurre si cambia el proceso?",
        answer:
          "La arquitectura se documenta para facilitar ajustes y evolución. El alcance de cada cambio se acuerda antes de desarrollarlo.",
      },
    ],
  },
  automatizaciones: {
    hero: "Automatizá tareas repetitivas sin convertirlas en una caja negra.",
    description:
      "Analizamos procesos manuales y diseñamos flujos automáticos con reglas claras, seguimiento y manejo de errores. Cada automatización se construye sobre el proceso real, no sobre una receta genérica.",
    problems: [
      "Copiar datos entre herramientas consume tiempo y genera errores.",
      "Tareas recurrentes dependen de recordatorios manuales.",
      "No existe visibilidad sobre cuándo falla una ejecución.",
    ],
    benefits: [
      "Menos intervención manual en tareas repetibles.",
      "Registros claros de cada ejecución y su estado.",
      "Procesos más consistentes y fáciles de revisar.",
    ],
    included: [
      "Mapa de tareas y puntos de automatización",
      "Reglas de negocio y validaciones",
      "Integraciones y notificaciones",
      "Registro, alertas y documentación",
    ],
    scope: [
      "Procesamiento de información",
      "Flujos de aprobación",
      "Notificaciones automáticas",
      "Ejecuciones programadas",
    ],
    deliverables: [
      "Diagrama del flujo",
      "Automatización implementada",
      "Manejo de errores y reintentos",
      "Documentación operativa",
    ],
    process: [
      "Identificar tareas repetitivas y excepciones.",
      "Diseñar reglas, entradas y resultados.",
      "Implementar y probar casos normales y de error.",
      "Monitorear y ajustar según uso real.",
    ],
    technologies: ["Node.js", "APIs REST", "Webhooks", "Cron", "Zod"],
    faqs: [
      {
        question: "¿Todas las tareas pueden automatizarse?",
        answer:
          "No. Evaluamos repetición, criterio necesario, riesgo y disponibilidad de datos antes de recomendar una automatización.",
      },
      {
        question: "¿Qué pasa si una integración falla?",
        answer:
          "El diseño contempla registros, alertas y, cuando corresponde, reintentos. La respuesta depende del servicio integrado.",
      },
      {
        question: "¿Se puede modificar el flujo después?",
        answer:
          "Sí. Las reglas y pasos se documentan para que puedan evolucionar con el proceso.",
      },
    ],
  },
  integraciones: {
    hero: "Conectá herramientas y hacé que la información viaje con criterio.",
    description:
      "Diseñamos integraciones entre plataformas existentes para evitar datos dispersos y procesos desconectados. Se definen contratos, responsabilidades y manejo de errores antes de conectar sistemas.",
    problems: [
      "Los equipos cargan la misma información en varias plataformas.",
      "Los datos no llegan a tiempo o quedan desactualizados.",
      "Una integración existente falla sin alertas claras.",
    ],
    benefits: [
      "Información sincronizada según reglas explícitas.",
      "Menos cargas manuales y duplicación.",
      "Mayor visibilidad sobre errores y estados de intercambio.",
    ],
    included: [
      "Evaluación de APIs y herramientas",
      "Diseño de contratos y flujos",
      "Conectores, webhooks y sincronización",
      "Pruebas, observabilidad y documentación",
    ],
    scope: [
      "Conexión entre aplicaciones",
      "Sincronización de datos",
      "Automatización de intercambios",
      "Reconciliación y manejo de errores",
    ],
    deliverables: [
      "Mapa de integración",
      "Conectores implementados",
      "Reglas de validación",
      "Monitoreo y documentación",
    ],
    process: [
      "Analizar sistemas, datos y límites de cada plataforma.",
      "Definir contratos y escenarios de error.",
      "Implementar y probar con datos controlados.",
      "Publicar, monitorear y documentar.",
    ],
    technologies: ["REST", "GraphQL", "Webhooks", "OAuth", "JSON"],
    faqs: [
      {
        question: "¿Necesitamos una API oficial?",
        answer:
          "No siempre, pero debe existir una forma segura y estable de intercambiar datos. Evaluamos alternativas y sus límites.",
      },
      {
        question: "¿Se puede integrar una herramienta heredada?",
        answer:
          "Depende de sus capacidades. Podemos analizar opciones como APIs, exportaciones, archivos o conexiones directas.",
      },
      {
        question: "¿La integración funciona en tiempo real?",
        answer:
          "Puede ser síncrona, por eventos o programada. La elección depende del servicio y del nivel de actualización requerido.",
      },
    ],
  },
  "open-source": {
    hero: "Open Source con evaluación, implementación y soporte profesional.",
    description:
      "Evaluamos soluciones Open Source según el contexto del proyecto y las implementamos cuando aportan una ventaja real. El trabajo incluye configuración, personalización, despliegue y mantenimiento.",
    problems: [
      "La empresa quiere controlar sus datos y reducir dependencia de proveedores.",
      "Existe una herramienta Open Source prometedora, pero falta criterio para desplegarla.",
      "La solución necesita personalización e integración con el entorno actual.",
    ],
    benefits: [
      "Mayor control sobre datos, configuración y evolución.",
      "Decisiones basadas en requisitos reales, no solo en licencia.",
      "Implementación documentada y mantenible.",
    ],
    included: [
      "Evaluación de alternativas",
      "Configuración y personalización",
      "Integración con sistemas existentes",
      "Despliegue y mantenimiento",
    ],
    scope: [
      "Selección de herramientas",
      "Implementación y configuración",
      "Extensiones o módulos",
      "Infraestructura y soporte",
    ],
    deliverables: [
      "Comparativa técnica",
      "Entorno configurado",
      "Personalizaciones documentadas",
      "Plan de actualización",
    ],
    process: [
      "Definir necesidades y restricciones.",
      "Comparar opciones y costos totales.",
      "Configurar, integrar y probar.",
      "Desplegar y acordar mantenimiento.",
    ],
    technologies: ["Linux", "Docker", "PostgreSQL", "Git", "CI/CD"],
    faqs: [
      {
        question: "¿Open Source significa que no tiene costos?",
        answer:
          "No. Puede haber costos de infraestructura, implementación, personalización, soporte y mantenimiento.",
      },
      {
        question: "¿Qué solución recomendarían?",
        answer:
          "No existe una opción universal. La recomendación depende del proceso, el equipo, la infraestructura y las restricciones.",
      },
      {
        question: "¿Pueden mantener una instalación existente?",
        answer:
          "Sí, si podemos revisar su estado, dependencias y configuración. El alcance se define después de una evaluación.",
      },
    ],
  },
  "mantenimiento-soporte": {
    hero: "Un plan mensual para que tu sistema no se detenga.",
    description:
      "El soporte técnico continuo es la forma de que la solución siga siendo confiable mientras el negocio cambia. Trabajamos con planes mensuales que combinan monitoreo, mantenimiento preventivo, atención de incidencias y horas para mejoras evolutivas.",
    problems: [
      "Actualizaciones pendientes generan riesgo técnico.",
      "No existe un proceso claro para resolver incidencias.",
      "El sistema depende del conocimiento de una sola persona.",
    ],
    benefits: [
      "Menos interrupciones y mejor previsibilidad operativa.",
      "Historial claro de cambios, incidencias y decisiones.",
      "Un equipo técnico disponible sin tener que contratar uno interno.",
    ],
    included: [
      "Revisión del estado actual",
      "Monitoreo y mantenimiento preventivo",
      "Actualizaciones y correcciones",
      "Horas mensuales para mejoras",
    ],
    scope: [
      "Soporte mensual con SLA",
      "Mantenimiento preventivo y correctivo",
      "Actualizaciones de seguridad",
      "Mejoras evolutivas acordadas",
    ],
    deliverables: [
      "Diagnóstico técnico inicial",
      "Registro mensual de intervenciones",
      "Plan de actualizaciones",
      "Recomendaciones de continuidad",
    ],
    process: [
      "Revisar estado, dependencias y riesgos.",
      "Acordar alcance, canales y tiempos de respuesta.",
      "Intervenir con cambios controlados.",
      "Documentar, medir y planificar la evolución.",
    ],
    technologies: ["Monitoreo", "Backups", "CI/CD", "Seguridad", "Logs"],
    faqs: [
      {
        question: "¿El soporte es un pago mensual?",
        answer:
          "Sí. Trabajamos con un plan mensual que combina monitoreo, mantenimiento e horas de mejora. El alcance y los tiempos de respuesta se acuerdan antes de empezar.",
      },
      {
        question: "¿Pueden mantener cualquier sistema?",
        answer:
          "No siempre. Primero evaluamos tecnología, documentación, dependencias y acceso al entorno para definir si podemos hacernos cargo.",
      },
      {
        question: "¿Qué incluye el monitoreo?",
        answer:
          "Depende del proyecto. Puede incluir disponibilidad, errores, recursos o alertas específicas, con un canal definido para cada tipo de incidente.",
      },
    ],
  },
  "consultoria-tecnologica": {
    hero: "Decisiones técnicas alineadas con objetivos reales.",
    description:
      "Acompañamos análisis, planificación y selección de herramientas para que la inversión tecnológica tenga una dirección clara. El resultado es una hoja de ruta fundamentada, no una lista de productos.",
    problems: [
      "La empresa necesita digitalizarse pero no sabe por dónde empezar.",
      "Existe tecnología actual que no funciona como debería.",
      "Varias áreas proponen soluciones sin una arquitectura común.",
    ],
    benefits: [
      "Una visión compartida del problema y las prioridades.",
      "Riesgos técnicos y operativos visibles.",
      "Decisiones de arquitectura y herramientas justificadas.",
    ],
    included: [
      "Entrevistas y análisis de necesidades",
      "Evaluación tecnológica",
      "Planificación y priorización",
      "Recomendaciones y acompañamiento",
    ],
    scope: [
      "Diagnóstico de procesos",
      "Arquitectura y selección de herramientas",
      "Plan de digitalización",
      "Acompañamiento de ejecución",
    ],
    deliverables: [
      "Informe de diagnóstico",
      "Recomendaciones priorizadas",
      "Hoja de ruta",
      "Criterios de decisión",
    ],
    process: [
      "Entender contexto, objetivos y restricciones.",
      "Analizar procesos y tecnología existente.",
      "Comparar alternativas y riesgos.",
      "Definir una hoja de ruta concreta.",
    ],
    technologies: ["Arquitectura", "Auditoría", "Roadmap", "Seguridad", "Datos"],
    faqs: [
      {
        question: "¿La consultoría incluye desarrollo?",
        answer:
          "Puede incluir una etapa de ejecución si se acuerda. El alcance inicial se define según la necesidad.",
      },
      {
        question: "¿Recomiendan una herramienta específica?",
        answer:
          "Solo cuando la opción se ajusta al contexto. La recomendación se fundamenta en requisitos y restricciones.",
      },
      {
        question: "¿Qué información necesitan?",
        answer:
          "Procesos, objetivos, herramientas actuales, restricciones y expectativas. La profundidad depende del alcance.",
      },
    ],
  },
};

export const serviceDetailsEn: Readonly<Record<string, ServiceDetail>> = {
  "desarrollo-web": {
    hero: "Professional, fast interfaces built to convert.",
    description:
      "We create corporate sites, landing pages and custom digital experiences. The solution is designed around the commercial message, content needs and conversion goals.",
    problems: [
      "An outdated web presence does not clearly explain what the company offers.",
      "A template limits the site's identity, content and evolution.",
      "Speed, accessibility or SEO issues undermine trust and reach.",
    ],
    benefits: [
      "A clear, consistent experience on desktop, tablet and mobile.",
      "Content organized so the value proposition is understood quickly.",
      "A technical base ready for performance, SEO and future integrations.",
    ],
    included: [
      "Information architecture and user journey",
      "Responsive design and visual system",
      "Frontend development and technical setup",
      "Required integrations and quality testing",
    ],
    scope: [
      "Institutional and corporate sites",
      "Commercial pages and landing pages",
      "Custom digital experiences",
      "Multi-section content and forms",
    ],
    deliverables: [
      "Responsive interface",
      "Source code and documentation",
      "Technical SEO setup",
      "Launch checklist",
    ],
    process: [
      "Define goals, audience and content.",
      "Design structure, journeys and visual system.",
      "Build, test and optimize.",
      "Launch and document maintenance criteria.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Technical SEO"],
    faqs: [
      {
        question: "Do you work with an existing template?",
        answer:
          "If the project already has a valid base, we can evaluate it. If it limits the experience or evolution, we propose a custom implementation.",
      },
      {
        question: "Is content included?",
        answer:
          "The scope of copywriting and content production is defined per project. We can structure content and collaborate on its preparation.",
      },
      {
        question: "How is the timeline defined?",
        answer:
          "It depends on scope, number of pages, available content and integrations. It is agreed after the discovery stage.",
      },
    ],
  },
  "sistemas-a-medida": {
    hero: "A system that reflects how your company works.",
    description:
      "We design administrative platforms, control panels and multi-user systems tailored to specific processes. The priority is reducing scattered tasks and making the state of operations visible.",
    problems: [
      "Information spread across spreadsheets, messages and disconnected tools.",
      "Processes that depend on memory or a single person.",
      "Difficulty tracking owners, statuses and changes.",
    ],
    benefits: [
      "Centralized information that is easier to consult.",
      "Flows consistent with real roles and responsibilities.",
      "A base that can grow with new operations and modules.",
    ],
    included: [
      "Process and data discovery",
      "User, role and permission model",
      "Operational screens and dashboards",
      "Testing, documentation and rollout",
    ],
    scope: [
      "Administrative and customer management",
      "Control dashboards",
      "Internal processes and approvals",
      "Multi-user tools",
    ],
    deliverables: [
      "Functional system model",
      "Interface and workflow",
      "Defined access and permissions",
      "Operations documentation",
    ],
    process: [
      "Map processes, data and roles.",
      "Prioritize modules and business rules.",
      "Build iterations with validation.",
      "Implement, train and support.",
    ],
    technologies: ["Next.js", "TypeScript", "APIs", "PostgreSQL", "Zod"],
    faqs: [
      {
        question: "Can it replace a spreadsheet?",
        answer:
          "Yes. We first assess what data, rules and controls the process needs to decide whether a custom application offers advantages.",
      },
      {
        question: "Can the system have different users?",
        answer:
          "Yes, if the scope requires it. Roles, permissions and access rules are defined per project.",
      },
      {
        question: "What happens if the process changes?",
        answer:
          "The architecture is documented to make adjustments and evolution easier. The scope of each change is agreed before development.",
      },
    ],
  },
  automatizaciones: {
    hero: "Automate repetitive tasks without turning them into a black box.",
    description:
      "We analyze manual processes and design automated flows with clear rules, tracking and error handling. Every automation is built on the real process, not on a generic recipe.",
    problems: [
      "Copying data between tools takes time and creates errors.",
      "Recurring tasks depend on manual reminders.",
      "There is no visibility into when an execution fails.",
    ],
    benefits: [
      "Less manual intervention in repeatable tasks.",
      "Clear records of every execution and its status.",
      "More consistent processes that are easier to review.",
    ],
    included: [
      "Task map and automation points",
      "Business rules and validations",
      "Integrations and notifications",
      "Logging, alerts and documentation",
    ],
    scope: [
      "Information processing",
      "Approval flows",
      "Automated notifications",
      "Scheduled executions",
    ],
    deliverables: [
      "Flow diagram",
      "Implemented automation",
      "Error handling and retries",
      "Operations documentation",
    ],
    process: [
      "Identify repetitive tasks and exceptions.",
      "Design rules, inputs and outputs.",
      "Implement and test normal and error cases.",
      "Monitor and adjust based on real usage.",
    ],
    technologies: ["Node.js", "REST APIs", "Webhooks", "Cron", "Zod"],
    faqs: [
      {
        question: "Can every task be automated?",
        answer:
          "No. We assess repetition, required judgement, risk and data availability before recommending an automation.",
      },
      {
        question: "What happens if an integration fails?",
        answer:
          "The design includes logging, alerts and, where appropriate, retries. The response depends on the integrated service.",
      },
      {
        question: "Can the flow be changed later?",
        answer:
          "Yes. Rules and steps are documented so they can evolve with the process.",
      },
    ],
  },
  integraciones: {
    hero: "Connect tools and make information travel with judgement.",
    description:
      "We design integrations between existing platforms to avoid scattered data and disconnected processes. Contracts, responsibilities and error handling are defined before connecting systems.",
    problems: [
      "Teams enter the same information into several platforms.",
      "Data does not arrive on time or becomes outdated.",
      "An existing integration fails without clear alerts.",
    ],
    benefits: [
      "Information synchronized according to explicit rules.",
      "Less manual entry and duplication.",
      "Greater visibility into errors and exchange statuses.",
    ],
    included: [
      "Evaluation of APIs and tools",
      "Contract and flow design",
      "Connectors, webhooks and synchronization",
      "Testing, observability and documentation",
    ],
    scope: [
      "Connection between applications",
      "Data synchronization",
      "Exchange automation",
      "Reconciliation and error handling",
    ],
    deliverables: [
      "Integration map",
      "Implemented connectors",
      "Validation rules",
      "Monitoring and documentation",
    ],
    process: [
      "Analyze systems, data and limits of each platform.",
      "Define contracts and error scenarios.",
      "Implement and test with controlled data.",
      "Launch, monitor and document.",
    ],
    technologies: ["REST", "GraphQL", "Webhooks", "OAuth", "JSON"],
    faqs: [
      {
        question: "Do we need an official API?",
        answer:
          "Not always, but there must be a safe and stable way to exchange data. We evaluate alternatives and their limits.",
      },
      {
        question: "Can a legacy tool be integrated?",
        answer:
          "It depends on its capabilities. We can analyze options such as APIs, exports, files or direct connections.",
      },
      {
        question: "Does the integration work in real time?",
        answer:
          "It can be synchronous, event-driven or scheduled. The choice depends on the service and the required level of freshness.",
      },
    ],
  },
  "open-source": {
    hero: "Open Source with evaluation, implementation and professional support.",
    description:
      "We evaluate Open Source solutions according to each project's context and implement them when they provide a real advantage. The work includes configuration, customization, deployment and maintenance.",
    problems: [
      "The company wants to control its data and reduce vendor dependency.",
      "A promising Open Source tool exists, but there is no judgement on how to deploy it.",
      "The solution needs customization and integration with the current environment.",
    ],
    benefits: [
      "Greater control over data, configuration and evolution.",
      "Decisions based on real requirements, not only on licensing.",
      "A documented, maintainable implementation.",
    ],
    included: [
      "Evaluation of alternatives",
      "Configuration and customization",
      "Integration with existing systems",
      "Deployment and maintenance",
    ],
    scope: [
      "Tool selection",
      "Implementation and configuration",
      "Extensions or modules",
      "Infrastructure and support",
    ],
    deliverables: [
      "Technical comparison",
      "Configured environment",
      "Documented customizations",
      "Update plan",
    ],
    process: [
      "Define needs and constraints.",
      "Compare options and total costs.",
      "Configure, integrate and test.",
      "Deploy and agree on maintenance.",
    ],
    technologies: ["Linux", "Docker", "PostgreSQL", "Git", "CI/CD"],
    faqs: [
      {
        question: "Does Open Source mean there is no cost?",
        answer:
          "No. There may be infrastructure, implementation, customization, support and maintenance costs.",
      },
      {
        question: "Which solution would you recommend?",
        answer:
          "There is no universal option. The recommendation depends on the process, team, infrastructure and constraints.",
      },
      {
        question: "Can you maintain an existing installation?",
        answer:
          "Yes, if we can review its state, dependencies and configuration. The scope is defined after an assessment.",
      },
    ],
  },
  "mantenimiento-soporte": {
    hero: "A monthly plan so your system never stops.",
    description:
      "Ongoing technical support is how the solution stays reliable while the business changes. We work with monthly plans that combine monitoring, preventive maintenance, incident handling and hours for evolutionary improvements.",
    problems: [
      "Pending updates create technical risk.",
      "There is no clear process for resolving incidents.",
      "The system depends on one person's knowledge.",
    ],
    benefits: [
      "Fewer interruptions and better operational predictability.",
      "A clear history of changes, incidents and decisions.",
      "A technical team available without hiring one in-house.",
    ],
    included: [
      "Review of the current state",
      "Monitoring and preventive maintenance",
      "Updates and fixes",
      "Monthly hours for improvements",
    ],
    scope: [
      "Monthly support with SLA",
      "Preventive and corrective maintenance",
      "Security updates",
      "Agreed evolutionary improvements",
    ],
    deliverables: [
      "Initial technical diagnosis",
      "Monthly intervention log",
      "Update plan",
      "Continuity recommendations",
    ],
    process: [
      "Review state, dependencies and risks.",
      "Agree on scope, channels and response times.",
      "Intervene with controlled changes.",
      "Document, measure and plan evolution.",
    ],
    technologies: ["Monitoring", "Backups", "CI/CD", "Security", "Logs"],
    faqs: [
      {
        question: "Is support a monthly fee?",
        answer:
          "Yes. We work with a monthly plan that combines monitoring, maintenance and improvement hours. Scope and response times are agreed before starting.",
      },
      {
        question: "Can you maintain any system?",
        answer:
          "Not always. We first assess technology, documentation, dependencies and access to the environment to define whether we can take it on.",
      },
      {
        question: "What does monitoring include?",
        answer:
          "It depends on the project. It may include availability, errors, resources or specific alerts, with a defined channel for each type of incident.",
      },
    ],
  },
  "consultoria-tecnologica": {
    hero: "Technical decisions aligned with real goals.",
    description:
      "We support analysis, planning and tool selection so technology investment has a clear direction. The result is a grounded roadmap, not a list of products.",
    problems: [
      "The company needs to go digital but does not know where to start.",
      "Current technology does not work as it should.",
      "Several areas propose solutions without a shared architecture.",
    ],
    benefits: [
      "A shared view of the problem and priorities.",
      "Technical and operational risks made visible.",
      "Justified architecture and tooling decisions.",
    ],
    included: [
      "Interviews and needs analysis",
      "Technology evaluation",
      "Planning and prioritization",
      "Recommendations and support",
    ],
    scope: [
      "Process diagnosis",
      "Architecture and tool selection",
      "Digitalization plan",
      "Execution support",
    ],
    deliverables: [
      "Diagnosis report",
      "Prioritized recommendations",
      "Roadmap",
      "Decision criteria",
    ],
    process: [
      "Understand context, goals and constraints.",
      "Analyze existing processes and technology.",
      "Compare alternatives and risks.",
      "Define a concrete roadmap.",
    ],
    technologies: ["Architecture", "Audit", "Roadmap", "Security", "Data"],
    faqs: [
      {
        question: "Does consulting include development?",
        answer:
          "It can include an execution stage if agreed. The initial scope is defined according to the need.",
      },
      {
        question: "Do you recommend a specific tool?",
        answer:
          "Only when the option fits the context. Recommendations are based on requirements and constraints.",
      },
      {
        question: "What information do you need?",
        answer:
          "Processes, goals, current tools, constraints and expectations. The depth depends on the scope.",
      },
    ],
  },
};

const sharedFaqsPt = [
  {
    question: "Como definimos o escopo?",
    answer:
      "Após entender o contexto, alinhamos objetivos, prioridades, entregas e restrições antes de iniciar o trabalho.",
  },
  {
    question: "Vocês trabalham com a tecnologia que já utilizamos?",
    answer:
      "Sim. Avaliamos a plataforma existente e podemos integrá-la, mantê-la ou propor uma modernização gradual.",
  },
  {
    question: "O suporte está incluído?",
    answer:
      "O suporte contínuo pode ser contratado em um plano mensal com escopo e prazos de resposta acordados.",
  },
];

const serviceDetailsPt: Readonly<Record<string, ServiceDetail>> =
  Object.fromEntries(
    getServicios("pt").map((service) => [
      service.id,
      {
        hero: service.short,
        description: service.description,
        problems: [
          "Processos manuais ou ferramentas desconectadas dificultam a operação.",
          "A solução atual não acompanha as necessidades da equipe.",
          "Falta visibilidade para priorizar melhorias e tomar decisões.",
        ],
        benefits: [
          "Uma solução alinhada aos processos e objetivos do negócio.",
          "Mais clareza sobre informações, responsabilidades e resultados.",
          "Uma base preparada para manutenção e evolução contínuas.",
        ],
        included: service.entregables,
        scope: service.entregables,
        deliverables: service.entregables,
        process: [
          "Entender o contexto, os objetivos e as restrições.",
          "Definir escopo, prioridades e critérios de aceitação.",
          "Implementar, testar e validar a solução.",
          "Documentar e planejar o suporte e a evolução.",
        ],
        technologies: service.stack,
        faqs: sharedFaqsPt,
      },
    ]),
  );

export function getServiceDetail(
  locale: Locale = "es",
  id: string,
): ServiceDetail | undefined {
  return (locale === "en"
    ? serviceDetailsEn
    : locale === "pt"
      ? serviceDetailsPt
      : serviceDetails)[id];
}
