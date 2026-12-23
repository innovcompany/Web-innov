import type { Locale } from "@/lib/i18n";

export type Freno = {
  id: string;
  label: string;
  answer: string;
  /** Identificador de servicio (slug español). */
  servicio: string;
  message: string;
};

type HomeCopy = {
  finder: {
    title: string;
    hint: string;
    cta: string;
    more: string;
    items: readonly Freno[];
  };
  projects: { eyebrow: string; title: string; description: string; open: string; all: string };
  process: { eyebrow: string; title: string; description: string; tabs: string };
  founder: { eyebrow: string; quote: string; role: string; cta: string };
  faq: { eyebrow: string; title: string; items: ReadonlyArray<{ question: string; answer: string }> };
};

export const homeCopy: Readonly<Record<Locale, HomeCopy>> = {
  es: {
    finder: {
      title: "¿Qué te está frenando?",
      hint: "Elegí una opción y mirá cómo lo resolvemos.",
      cta: "Consultar por WhatsApp",
      more: "Ver el servicio",
      items: [
        { id: "manual", label: "Procesos manuales que llevan demasiado tiempo", servicio: "automatizaciones", answer: "Convertimos esas tareas en flujos automáticos, con registro y alertas para que sepas que cada paso se cumplió.", message: "Hola INNOV, en mi negocio hay procesos manuales que llevan demasiado tiempo y quiero automatizarlos." },
        { id: "sistema", label: "Un sistema que no se adapta a cómo trabajo", servicio: "sistemas-a-medida", answer: "Diseñamos un sistema de gestión según tus procesos, roles y permisos. La tecnología se adapta a tu negocio, no al revés.", message: "Hola INNOV, mi sistema actual no se adapta a cómo trabajamos y quiero evaluar uno a medida." },
        { id: "datos", label: "Información desordenada o repartida", servicio: "integraciones", answer: "Conectamos las herramientas que ya usás para que los datos viajen solos y no haya que cargarlos dos veces.", message: "Hola INNOV, tenemos la información repartida en distintos lugares y quiero ordenarla." },
        { id: "web", label: "Mi web no muestra lo que vale mi negocio", servicio: "desarrollo-web", answer: "Hacemos páginas web, plataformas y tiendas online a medida, rápidas y claras, para que te encuentren y te elijan.", message: "Hola INNOV, quiero mejorar la presencia web de mi negocio." },
        { id: "idea", label: "Tengo una idea y no sé por dónde empezar", servicio: "consultoria-tecnologica", answer: "La ordenamos con vos: alcance, riesgos y una hoja de ruta realista antes de invertir en desarrollo.", message: "Hola INNOV, tengo una idea y quiero que me ayuden a llevarla adelante." },
      ],
    },
    projects: { eyebrow: "Lo que construimos", title: "Productos propios y demos que podés recorrer.", description: "Cada ficha aclara si es un producto propio o una demostración. Las pantallas son ilustrativas.", open: "Ver ficha", all: "Ver todos los proyectos" },
    process: { eyebrow: "Cómo trabajamos", title: "Sabés qué pasa en cada etapa.", description: "Cinco pasos, desde entender tu negocio hasta acompañar lo que ya está funcionando.", tabs: "Etapas del proceso" },
    founder: { eyebrow: "Quién está detrás", quote: "Creemos que cada negocio es distinto y que la tecnología se tiene que adaptar al negocio, no al revés.", role: "Fundador de INNOV", cta: "Escribinos" },
    faq: {
      eyebrow: "Antes de escribirnos",
      title: "Preguntas frecuentes",
      items: [
        { question: "¿Cuánto cuesta un proyecto?", answer: "Depende del alcance. Primero entendemos qué necesitás y después te armamos una propuesta." },
        { question: "¿Tengo que saber exactamente qué quiero?", answer: "No. No hace falta que tengas el alcance cerrado: empezamos por entender el problema." },
        { question: "Ya tengo un sistema, ¿pueden trabajar con él?", answer: "Sí, lo evaluamos. Podemos integrarlo, modernizarlo y automatizar procesos sin frenar tu operación." },
        { question: "¿Cuánto tarda?", answer: "Depende del alcance, el contenido disponible y las integraciones. El plazo se acuerda después del relevamiento." },
        { question: "¿Qué pasa después de la entrega?", answer: "Según el servicio, damos mantenimiento y soporte para acompañar lo que ya está funcionando." },
      ],
    },
  },
  en: {
    finder: {
      title: "What is holding you back?",
      hint: "Pick an option and see how we solve it.",
      cta: "Ask on WhatsApp",
      more: "See the service",
      items: [
        { id: "manual", label: "Manual processes that take too long", servicio: "automatizaciones", answer: "We turn those tasks into automated flows, with logs and alerts so you know every step was done.", message: "Hi INNOV, my business has manual processes that take too long and I want to automate them." },
        { id: "sistema", label: "A system that doesn't fit how I work", servicio: "sistemas-a-medida", answer: "We design a management system around your processes, roles and permissions. Technology adapts to your business, not the other way around.", message: "Hi INNOV, our current system doesn't fit how we work and I want to explore a custom one." },
        { id: "datos", label: "Messy or scattered information", servicio: "integraciones", answer: "We connect the tools you already use so data flows on its own and nobody types it twice.", message: "Hi INNOV, our information is scattered and I want to organize it." },
        { id: "web", label: "My website doesn't show what my business is worth", servicio: "desarrollo-web", answer: "We build fast, clear, custom websites, platforms and online stores so people find you and choose you.", message: "Hi INNOV, I want to improve my business's web presence." },
        { id: "idea", label: "I have an idea and don't know where to start", servicio: "consultoria-tecnologica", answer: "We shape it with you: scope, risks and a realistic roadmap before you invest in development.", message: "Hi INNOV, I have an idea and I'd like help bringing it to life." },
      ],
    },
    projects: { eyebrow: "What we build", title: "Our own products and demos you can explore.", description: "Each page states whether it is our own product or a demo. Screens are illustrative.", open: "View details", all: "See all projects" },
    process: { eyebrow: "How we work", title: "You know what happens at every stage.", description: "Five steps, from understanding your business to supporting what is already running.", tabs: "Process stages" },
    founder: { eyebrow: "Who is behind it", quote: "We believe every business is different and technology has to adapt to the business, not the other way around.", role: "Founder of INNOV", cta: "Write to us" },
    faq: {
      eyebrow: "Before you write",
      title: "Frequently asked questions",
      items: [
        { question: "How much does a project cost?", answer: "It depends on the scope. We first understand what you need and then put together a proposal." },
        { question: "Do I need to know exactly what I want?", answer: "No. You don't need a closed scope: we start by understanding the problem." },
        { question: "I already have a system. Can you work with it?", answer: "Yes, we assess it. We can integrate it, modernize it and automate processes without stopping your operation." },
        { question: "How long does it take?", answer: "It depends on scope, available content and integrations. The timeline is agreed after discovery." },
        { question: "What happens after delivery?", answer: "Depending on the service, we provide maintenance and support for what is already running." },
      ],
    },
  },
  pt: {
    finder: {
      title: "O que está travando você?",
      hint: "Escolha uma opção e veja como resolvemos.",
      cta: "Consultar pelo WhatsApp",
      more: "Ver o serviço",
      items: [
        { id: "manual", label: "Processos manuais que demoram demais", servicio: "automatizaciones", answer: "Transformamos essas tarefas em fluxos automáticos, com registros e alertas para você saber que cada etapa foi concluída.", message: "Olá, INNOV! Meu negócio tem processos manuais demorados e quero automatizá-los." },
        { id: "sistema", label: "Um sistema que não se adapta ao meu trabalho", servicio: "sistemas-a-medida", answer: "Criamos um sistema de gestão conforme seus processos, perfis e permissões. A tecnologia se adapta ao negócio, não o contrário.", message: "Olá, INNOV! Nosso sistema atual não se adapta ao nosso trabalho e quero avaliar um sob medida." },
        { id: "datos", label: "Informações desorganizadas ou espalhadas", servicio: "integraciones", answer: "Conectamos as ferramentas que você já usa para os dados circularem sozinhos, sem digitar duas vezes.", message: "Olá, INNOV! Nossas informações estão espalhadas e quero organizá-las." },
        { id: "web", label: "Meu site não mostra o valor do meu negócio", servicio: "desarrollo-web", answer: "Criamos sites, plataformas e lojas online sob medida, rápidos e claros, para que encontrem e escolham você.", message: "Olá, INNOV! Quero melhorar a presença online do meu negócio." },
        { id: "idea", label: "Tenho uma ideia e não sei por onde começar", servicio: "consultoria-tecnologica", answer: "Organizamos com você: escopo, riscos e um plano realista antes de investir em desenvolvimento.", message: "Olá, INNOV! Tenho uma ideia e quero ajuda para colocá-la em prática." },
      ],
    },
    projects: { eyebrow: "O que construímos", title: "Produtos próprios e demonstrações para explorar.", description: "Cada página informa se é um produto próprio ou uma demonstração. As telas são ilustrativas.", open: "Ver detalhes", all: "Ver todos os projetos" },
    process: { eyebrow: "Como trabalhamos", title: "Você sabe o que acontece em cada etapa.", description: "Cinco passos, desde entender seu negócio até acompanhar o que já está funcionando.", tabs: "Etapas do processo" },
    founder: { eyebrow: "Quem está por trás", quote: "Acreditamos que cada negócio é diferente e que a tecnologia deve se adaptar ao negócio, não o contrário.", role: "Fundador da INNOV", cta: "Fale conosco" },
    faq: {
      eyebrow: "Antes de escrever",
      title: "Perguntas frequentes",
      items: [
        { question: "Quanto custa um projeto?", answer: "Depende do escopo. Primeiro entendemos o que você precisa e depois preparamos uma proposta." },
        { question: "Preciso saber exatamente o que quero?", answer: "Não. Você não precisa ter o escopo definido: começamos entendendo o problema." },
        { question: "Já tenho um sistema. Vocês trabalham com ele?", answer: "Sim, fazemos uma avaliação. Podemos integrar, modernizar e automatizar processos sem parar sua operação." },
        { question: "Quanto tempo leva?", answer: "Depende do escopo, do conteúdo disponível e das integrações. O prazo é combinado após o levantamento." },
        { question: "O que acontece depois da entrega?", answer: "Conforme o serviço, oferecemos manutenção e suporte para o que já está funcionando." },
      ],
    },
  },
};
