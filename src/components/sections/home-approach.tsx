import {
  ArrowUpRight,
  Compass,
  Layers,
  MessageSquareText,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechMarquee } from "@/components/visual/tech-marquee";
import { getTecnologias } from "@/content/tecnologias";
import { localeHref, type Locale } from "@/lib/i18n";

type Destino = {
  href: string;
  kicker: string;
  title: string;
  text: string;
  icon: LucideIcon;
};

const destinos: readonly Destino[] = [
  {
    href: "/empresa",
    kicker: "Empresa",
    title: "Quiénes somos y cómo pensamos.",
    text: "Un equipo de ingeniería que primero entiende el negocio y después elige la tecnología.",
    icon: Compass,
  },
  {
    href: "/servicios",
    kicker: "Capacidades",
    title: "Lo que podemos construir para vos.",
    text: "Productos, sistemas e integraciones que se adaptan a tu operación, no al revés.",
    icon: Layers,
  },
  {
    href: "/metodologia",
    kicker: "Metodología",
    title: "De la idea a la evolución.",
    text: "Un proceso claro, con entregas visibles y decisiones documentadas en cada etapa.",
    icon: Workflow,
  },
  {
    href: "/contacto",
    kicker: "Hablemos",
    title: "Contanos qué necesitás resolver.",
    text: "No hace falta que tengas el alcance definido. Empezamos por entender el problema.",
    icon: MessageSquareText,
  },
];

const copy = {
  es: {
    eyebrow: "Cómo pensamos",
    titleLead: "Tu problema no tiene que encajar en una ",
    titleAccent: "categoría.",
    description:
      "No vendemos un servicio cerrado ni tenemos un stack único. Entendemos el contexto, elegimos las tecnologías y construimos la solución que mejor responda a tu negocio. Después la acompañamos con soporte continuo.",
    note: "Si tu sistema quedó obsoleto, es difícil de mantener o depende de una tecnología que ya casi nadie usa, lo modernizamos, lo integramos con lo que ya tenés y automatizamos los procesos que hoy te quitan tiempo. Sin frenar la operación.",
    explore: "Explorar",
    techEyebrow: "Tecnología actual",
    techTitle: [
      { text: "Innovamos con tecnología actual." },
      { text: "Y nos adaptamos a la tuya.", className: "text-gradient" },
    ],
    techDescription:
      "Elegimos el stack en función del problema. Si tu operación ya funciona con otra tecnología, nos integramos y la hacemos evolucionar.",
  },
  en: {
    eyebrow: "How we think",
    titleLead: "Your problem doesn't have to fit into a ",
    titleAccent: "category.",
    description:
      "We don't sell a closed service or have a single stack. We understand the context, choose the technologies and build the solution that best responds to your business. Then we support it with ongoing support.",
    note: "If your system has become obsolete, is hard to maintain or depends on a technology almost no one uses anymore, we modernize it, integrate it with what you already have and automate the processes that eat your time today. Without stopping operations.",
    explore: "Explore",
    techEyebrow: "Current technology",
    techTitle: [
      { text: "We innovate with current technology." },
      { text: "And we adapt to yours.", className: "text-gradient" },
    ],
    techDescription:
      "We choose the stack based on the problem. If your operation already runs on another technology, we integrate with it and help it evolve.",
  },
  pt: {
    eyebrow: "Como pensamos",
    titleLead: "Seu problema não precisa caber em uma ",
    titleAccent: "categoria.",
    description:
      "Não vendemos um serviço fechado nem temos uma tecnologia única. Entendemos o contexto, escolhemos as ferramentas e construímos a solução mais adequada ao seu negócio. Depois, oferecemos suporte contínuo.",
    note: "Se seu sistema ficou obsoleto, é difícil de manter ou depende de uma tecnologia pouco utilizada, nós o modernizamos, integramos ao que você já tem e automatizamos processos que consomem seu tempo, sem interromper a operação.",
    explore: "Explorar",
    techEyebrow: "Tecnologia atual",
    techTitle: [
      { text: "Inovamos com tecnologia atual." },
      { text: "E nos adaptamos à sua.", className: "text-gradient" },
    ],
    techDescription:
      "Escolhemos a tecnologia conforme o desafio. Se sua operação já utiliza outra, nós nos integramos e ajudamos a fazê-la evoluir.",
  },
} as const;

const destinosEn: readonly Destino[] = [
  {
    href: "/empresa",
    kicker: "Company",
    title: "Who we are and how we think.",
    text: "An engineering team that understands the business first and chooses the technology after.",
    icon: Compass,
  },
  {
    href: "/servicios",
    kicker: "Capabilities",
    title: "What we can build for you.",
    text: "Products, systems and integrations that adapt to your operation, not the other way around.",
    icon: Layers,
  },
  {
    href: "/metodologia",
    kicker: "Methodology",
    title: "From idea to evolution.",
    text: "A clear process, with visible deliveries and documented decisions at every stage.",
    icon: Workflow,
  },
  {
    href: "/contacto",
    kicker: "Let's talk",
    title: "Tell us what you need to solve.",
    text: "You don't need to have the scope defined. We start by understanding the problem.",
    icon: MessageSquareText,
  },
];

const destinosPt: readonly Destino[] = [
  {
    href: "/empresa",
    kicker: "Sobre nós",
    title: "Quem somos e como pensamos.",
    text: "Uma equipe de engenharia que entende o negócio antes de escolher a tecnologia.",
    icon: Compass,
  },
  {
    href: "/servicios",
    kicker: "Capacidades",
    title: "O que podemos desenvolver para você.",
    text: "Produtos, sistemas e integrações que se adaptam à sua operação.",
    icon: Layers,
  },
  {
    href: "/metodologia",
    kicker: "Metodologia",
    title: "Da ideia à evolução.",
    text: "Um processo claro, com entregas visíveis e decisões documentadas em cada etapa.",
    icon: Workflow,
  },
  {
    href: "/contacto",
    kicker: "Vamos conversar",
    title: "Conte-nos o que você precisa resolver.",
    text: "Você não precisa ter o escopo definido. Começamos entendendo o problema.",
    icon: MessageSquareText,
  },
];

type HomeApproachProps = {
  locale?: Locale;
};

export function HomeApproach({ locale = "es" }: HomeApproachProps) {
  const t = copy[locale];
  const items = locale === "en" ? destinosEn : locale === "pt" ? destinosPt : destinos;

  return (
    <section className="relative overflow-hidden border-t border-line py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(230,198,76,0.09),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[24rem] w-[24rem] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(201,35,40,0.1),transparent_65%)] blur-2xl"
      />

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow={t.eyebrow}
                title={
                  <>
                    {t.titleLead}
                    <span className="text-gradient">{t.titleAccent}</span>
                  </>
                }
                description={t.description}
              />
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
                <span
                  aria-hidden="true"
                  className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow"
                />
                <p className="text-sm leading-relaxed text-muted">{t.note}</p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((destino, index) => {
                const Icon = destino.icon;
                const destacado = index === 3;

                return (
                  <Reveal key={destino.href} delay={index * 80} className="h-full">
                    <TiltCard className="h-full">
                      <Link
                        href={localeHref(locale, destino.href)}
                        className={`group tech-corners relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-colors duration-500 hover:border-line-strong sm:p-6 ${
                          destacado
                            ? "border-brand-yellow/20 bg-brand-yellow/[0.04]"
                            : "border-line bg-white/[0.02]"
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          style={{
                            background:
                              "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.07), transparent 65%)",
                          }}
                        />

                        <div className="flex items-start justify-between gap-4">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-black/30 text-brand-yellow">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.16em] text-dim">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <p className="mono-label mt-6">{destino.kicker}</p>
                        <h3 className="mt-2 text-lg font-semibold tracking-[-0.025em] text-paper">
                          {destino.title}
                        </h3>
                        <p className="mt-2.5 text-[0.8275rem] leading-relaxed text-muted">
                          {destino.text}
                        </p>

                        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-medium text-brand-yellow">
                          {t.explore}
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-20 sm:mt-24">
          <Reveal>
            <ScrollDrift distance={10}>
              <div className="flex flex-col gap-5 border-y border-line py-8 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mono-label">{t.techEyebrow}</p>
                  <TextReveal
                    as="p"
                    text={t.techTitle}
                    className="display-title mt-4 max-w-2xl text-[clamp(2rem,3.6vw,3.25rem)]"
                  />
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-muted">
                  {t.techDescription}
                </p>
              </div>
            </ScrollDrift>
          </Reveal>

          <TechMarquee items={getTecnologias(locale)} className="mt-2" />
        </div>
      </div>
    </section>
  );
}
