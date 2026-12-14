import type { Locale } from "@/lib/i18n";

export type NosotrosContent = {
  eyebrow: string;
  title: string;
  intro: string;
  body: readonly string[];
  identidad: string;
  mision: string;
  vision: string;
  filosofia: string;
  valores: ReadonlyArray<{ title: string; description: string }>;
  formaDeTrabajar: readonly string[];
  soporte: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly string[];
  };
};

export const nosotros: NosotrosContent = {
  eyebrow: "Quiénes somos",
  title: "Un equipo de ingeniería con mirada de negocio.",
  intro:
    "INNOV es un equipo de ingeniería de software. Trabajamos con organizaciones que necesitan convertir ideas, procesos o problemas concretos en sistemas digitales confiables, y acompañamos esos sistemas con soporte técnico continuo.",
  body: [
    "No empezamos por la tecnología: empezamos por entender qué hace tu negocio, dónde se pierde tiempo y qué información necesitás para decidir mejor. Recién después elegimos las herramientas.",
    "No tenemos un stack único ni un servicio cerrado. Trabajamos con tecnologías actuales y arquitecturas probadas, y nos adaptamos al lenguaje, la plataforma o el sistema que ya tengas. Si tu tecnología quedó vieja o es difícil de mantener, la modernizamos sin frenar la operación.",
    "Desarrollamos con estándares profesionales de ingeniería —código tipado, revisiones, pruebas y documentación— porque la calidad de la base determina cuánto puede crecer un producto. Y seguimos ahí después del lanzamiento: monitoreo, actualizaciones, respaldos y mejoras todos los meses.",
  ],
  identidad:
    "Ingeniería de software a medida y soporte técnico continuo. Nos hacemos cargo del sistema de punta a punta: desde la primera idea hasta el mantenimiento mensual.",
  mision:
    "Ayudar a empresas y organizaciones a convertir sus procesos y desafíos en sistemas digitales claros, eficientes y sostenibles en el tiempo, sin atarnos a una tecnología en particular.",
  vision:
    "Ser el socio tecnológico de referencia para las organizaciones que quieren crecer sobre bases digitales sólidas, con soluciones propias y decisiones bien fundamentadas.",
  filosofia:
    "La tecnología tiene valor cuando resuelve un problema real. Preferimos soluciones simples, medibles y mantenibles antes que complejidad innecesaria.",
  valores: [
    {
      title: "Claridad",
      description:
        "Explicamos qué hacemos, cómo y por qué. Sin cajas negras ni promesas vacías.",
    },
    {
      title: "Rigor técnico",
      description:
        "Arquitectura, tipado, pruebas y documentación como parte del trabajo, no como un extra.",
    },
    {
      title: "Compromiso",
      description:
        "Asumimos los plazos y la calidad como responsabilidad propia, no como aspiración.",
    },
    {
      title: "Evolución",
      description:
        "Diseñamos para que el sistema pueda crecer sin reescribirse cada año.",
    },
    {
      title: "Transparencia",
      description:
        "Estado real del proyecto, riesgos visibles y decisiones conversadas.",
    },
    {
      title: "Colaboración",
      description:
        "Trabajamos cerca del equipo del cliente, no en paralelo a él.",
    },
  ],
  formaDeTrabajar: [
    "Escuchamos antes de proponer: entendemos el negocio, las restricciones y los objetivos.",
    "Elegimos tecnologías actuales y arquitecturas probadas, y definimos alcance y prioridades por escrito.",
    "Construimos en ciclos cortos, con entregas visibles y ajustes sobre la marcha.",
    "Documentamos las decisiones técnicas para que el sistema no dependa de una sola persona.",
    "Acompañamos con soporte técnico continuo: monitoreo, actualizaciones, respaldos y mejoras planificadas para que la operación no se detenga.",
  ],
  soporte: {
    eyebrow: "Soporte continuo",
    title: "Un sistema no termina cuando se publica.",
    description:
      "El soporte técnico es parte central de nuestro trabajo: un plan mensual con monitoreo, actualizaciones, respaldos y mejoras evolutivas. Es la forma de que la solución siga siendo confiable mientras tu negocio cambia.",
    items: [
      "Monitoreo y alertas para detectar problemas antes de que afecten la operación.",
      "Actualizaciones de seguridad y mantenimiento preventivo.",
      "Respaldos, recuperación y documentación de cada intervención.",
      "Horas mensuales para mejoras evolutivas y nuevas necesidades.",
    ],
  },
};

export const nosotrosEn: NosotrosContent = {
  eyebrow: "Who we are",
  title: "An engineering team with a business perspective.",
  intro:
    "INNOV is a software engineering team. We work with organizations that need to turn ideas, processes or concrete problems into reliable digital systems, and we keep those systems running with ongoing technical support.",
  body: [
    "We don't start with technology: we start by understanding what your business does, where time is lost and what information you need to make better decisions. Only then do we choose the tools.",
    "We don't have a single stack or a closed service. We work with current technologies and proven architectures, and we adapt to the language, platform or system you already have. If your technology has aged or is hard to maintain, we modernize it without stopping operations.",
    "We build with professional engineering standards —typed code, reviews, tests and documentation— because the quality of the foundation determines how far a product can grow. And we stay after launch: monitoring, updates, backups and improvements every month.",
  ],
  identidad:
    "Custom software engineering and ongoing technical support. We take responsibility for the system end to end: from the first idea to monthly maintenance.",
  mision:
    "To help companies and organizations turn their processes and challenges into clear, efficient digital systems that last, without tying them to a particular technology.",
  vision:
    "To be the reference technology partner for organizations that want to grow on solid digital foundations, with their own solutions and well-founded decisions.",
  filosofia:
    "Technology has value when it solves a real problem. We prefer simple, measurable and maintainable solutions over unnecessary complexity.",
  valores: [
    {
      title: "Clarity",
      description:
        "We explain what we do, how and why. No black boxes and no empty promises.",
    },
    {
      title: "Technical rigor",
      description:
        "Architecture, typing, tests and documentation as part of the work, not an extra.",
    },
    {
      title: "Commitment",
      description:
        "We take deadlines and quality as our own responsibility, not an aspiration.",
    },
    {
      title: "Evolution",
      description:
        "We design so the system can grow without being rewritten every year.",
    },
    {
      title: "Transparency",
      description:
        "The real status of the project, visible risks and discussed decisions.",
    },
    {
      title: "Collaboration",
      description:
        "We work close to the client's team, not alongside it.",
    },
  ],
  formaDeTrabajar: [
    "We listen before proposing: we understand the business, constraints and goals.",
    "We choose current technologies and proven architectures, and define scope and priorities in writing.",
    "We build in short cycles, with visible deliveries and adjustments along the way.",
    "We document technical decisions so the system does not depend on a single person.",
    "We support you with ongoing technical support: monitoring, updates, backups and planned improvements so operations never stop.",
  ],
  soporte: {
    eyebrow: "Ongoing support",
    title: "A system doesn't end when it ships.",
    description:
      "Technical support is a central part of our work: a monthly plan with monitoring, updates, backups and evolutionary improvements. It's how the solution stays reliable while your business changes.",
    items: [
      "Monitoring and alerts to catch problems before they affect operations.",
      "Security updates and preventive maintenance.",
      "Backups, recovery and documentation of every intervention.",
      "Monthly hours for evolutionary improvements and new needs.",
    ],
  },
};

export const nosotrosPt: NosotrosContent = {
  eyebrow: "Quem somos",
  title: "Uma equipe de engenharia com visão de negócios.",
  intro:
    "A INNOV é uma equipe de engenharia de software. Ajudamos organizações a transformar ideias, processos e desafios concretos em sistemas digitais confiáveis, com suporte técnico contínuo.",
  body: [
    "Não começamos pela tecnologia: primeiro entendemos o que sua empresa faz, onde perde tempo e quais informações são necessárias para decidir melhor. Só então escolhemos as ferramentas.",
    "Não temos uma tecnologia única nem um serviço fechado. Trabalhamos com tecnologias atuais e arquiteturas comprovadas, adaptando-nos à linguagem, plataforma ou sistema existente. Se a tecnologia ficou ultrapassada ou difícil de manter, nós a modernizamos sem interromper a operação.",
    "Desenvolvemos com padrões profissionais de engenharia —código tipado, revisões, testes e documentação— e continuamos após o lançamento com monitoramento, atualizações, backups e melhorias mensais.",
  ],
  identidad:
    "Engenharia de software sob medida e suporte técnico contínuo. Cuidamos do sistema de ponta a ponta: da primeira ideia à manutenção mensal.",
  mision:
    "Ajudar empresas e organizações a transformar processos e desafios em sistemas digitais claros, eficientes e sustentáveis, sem dependência de uma tecnologia específica.",
  vision:
    "Ser o parceiro tecnológico de referência para organizações que desejam crescer sobre bases digitais sólidas, com soluções próprias e decisões bem fundamentadas.",
  filosofia:
    "A tecnologia tem valor quando resolve um problema real. Preferimos soluções simples, mensuráveis e fáceis de manter à complexidade desnecessária.",
  valores: [
    { title: "Clareza", description: "Explicamos o que fazemos, como e por quê. Sem caixas-pretas nem promessas vazias." },
    { title: "Rigor técnico", description: "Arquitetura, tipagem, testes e documentação fazem parte do trabalho, não são extras." },
    { title: "Compromisso", description: "Tratamos prazos e qualidade como nossa responsabilidade." },
    { title: "Evolução", description: "Projetamos sistemas que podem crescer sem precisar ser reescritos todos os anos." },
    { title: "Transparência", description: "Compartilhamos o estado real do projeto, os riscos e as decisões." },
    { title: "Colaboração", description: "Trabalhamos junto à equipe do cliente, não em paralelo." },
  ],
  formaDeTrabajar: [
    "Ouvimos antes de propor: entendemos o negócio, as restrições e os objetivos.",
    "Escolhemos tecnologias atuais e arquiteturas comprovadas e definimos escopo e prioridades por escrito.",
    "Desenvolvemos em ciclos curtos, com entregas visíveis e ajustes contínuos.",
    "Documentamos as decisões técnicas para que o sistema não dependa de uma única pessoa.",
    "Oferecemos suporte técnico contínuo, monitoramento, atualizações, backups e melhorias planejadas.",
  ],
  soporte: {
    eyebrow: "Suporte contínuo",
    title: "Um sistema não termina quando é publicado.",
    description:
      "O suporte técnico é parte central do nosso trabalho: um plano mensal com monitoramento, atualizações, backups e melhorias. Assim, a solução continua confiável enquanto seu negócio evolui.",
    items: [
      "Monitoramento e alertas para identificar problemas antes que afetem a operação.",
      "Atualizações de segurança e manutenção preventiva.",
      "Backups, recuperação e documentação de cada intervenção.",
      "Horas mensais para melhorias e novas necessidades.",
    ],
  },
};

export function getNosotros(locale: Locale = "es"): NosotrosContent {
  return locale === "en" ? nosotrosEn : locale === "pt" ? nosotrosPt : nosotros;
}
