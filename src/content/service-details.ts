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
    hero: "Continuidad operativa para soluciones que deben seguir funcionando.",
    description:
      "Acompañamos soluciones existentes con mantenimiento preventivo y correctivo, actualizaciones, monitoreo cuando corresponde y asistencia ante incidencias.",
    problems: [
      "Actualizaciones pendientes generan riesgo técnico.",
      "No existe un proceso claro para resolver incidencias.",
      "El sistema depende del conocimiento de una sola persona.",
    ],
    benefits: [
      "Menos interrupciones y mejor previsibilidad.",
      "Historial claro de cambios e incidencias.",
      "Un proceso definido para evolucionar la solución.",
    ],
    included: [
      "Revisión del estado actual",
      "Actualizaciones y correcciones",
      "Monitoreo cuando corresponda",
      "Asistencia y documentación",
    ],
    scope: [
      "Mantenimiento preventivo",
      "Corrección de incidencias",
      "Actualizaciones de seguridad",
      "Mejoras evolutivas acordadas",
    ],
    deliverables: [
      "Diagnóstico técnico",
      "Registro de intervenciones",
      "Plan de actualizaciones",
      "Recomendaciones de continuidad",
    ],
    process: [
      "Revisar estado, dependencias y riesgos.",
      "Priorizar incidencias y actualizaciones.",
      "Intervenir con cambios controlados.",
      "Documentar y planificar evolución.",
    ],
    technologies: ["CI/CD", "Monitoreo", "Backups", "Seguridad", "Logs"],
    faqs: [
      {
        question: "¿Pueden mantener cualquier sistema?",
        answer:
          "No siempre. Primero evaluamos tecnología, documentación, dependencias y acceso al entorno.",
      },
      {
        question: "¿Qué incluye el monitoreo?",
        answer:
          "Depende del proyecto. Puede incluir disponibilidad, errores, recursos o alertas específicas.",
      },
      {
        question: "¿Se acuerdan tiempos de respuesta?",
        answer:
          "Sí, cuando el alcance de soporte lo contempla. Los tiempos y canales se definen según el proyecto.",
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
