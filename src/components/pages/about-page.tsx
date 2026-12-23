import {
  ArrowUpRight,
  Code2,
  Compass,
  Layers,
  LifeBuoy,
  MessageSquareText,
  RefreshCw,
  Sparkles,
  Target,
  Telescope,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TiltCard } from "@/components/motion/tilt-card";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { TechMarquee } from "@/components/visual/tech-marquee";
import { getNosotros } from "@/content/nosotros";
import { getTecnologias } from "@/content/tecnologias";
import { localeHref, type Locale } from "@/lib/i18n";

const copy = {
  es: {
    heroEyebrow: "Empresa",
    heroTitle: "Ingeniería de software, sin moldes.",
    heroDescription:
      "Entendemos el contexto de tu negocio, elegimos la tecnología que mejor responde y construimos la solución. También modernizamos sistemas existentes y nos hacemos cargo del soporte continuo.",
    heroCta: "Conozcámonos",
    whoLabel: "Quiénes somos",
    approach: [
      {
        icon: MessageSquareText,
        title: "Escuchamos primero",
        text: "Entendemos el negocio, las restricciones y los objetivos antes de proponer una solución.",
      },
      {
        icon: Layers,
        title: "Elegimos el stack",
        text: "Seleccionamos tecnologías actuales y arquitecturas probadas, y nos adaptamos a lo que tu operación ya tiene.",
      },
      {
        icon: Code2,
        title: "Construimos a medida",
        text: "Diseñamos pensando en tu operación, en tu equipo y en cómo va a evolucionar el sistema.",
      },
      {
        icon: RefreshCw,
        title: "Acompañamos y damos soporte",
        text: "Documentamos, monitoreamos y mantenemos para que la solución siga siendo útil cuando el negocio cambie.",
      },
    ] satisfies ReadonlyArray<{ icon: LucideIcon; title: string; text: string }>,
    techLabel: "Tecnología a medida",
    techTitleLead: "No nos casamos con una tecnología. ",
    techTitleAccent: "Nos casamos con el problema.",
    techDescription:
      "Trabajamos con tecnología actual y nos integramos con los sistemas existentes. Si tu plataforma necesita evolucionar, la modernizamos, la conectamos con lo que ya usás y automatizamos lo que hoy te quita tiempo.",
    identityLabel: "Identidad",
    pillars: ["Misión", "Visión", "Filosofía"],
    valuesLabel: "Valores",
    valuesTitle: "Lo que sostiene cada decisión.",
    methodLabel: "Forma de trabajar",
    supportNote:
      "Plan mensual, alcance claro y un equipo que ya conoce tu sistema.",
    supportCta: "Consultar soporte",
    ctaTitle: "Convirtamos una necesidad concreta en una solución tecnológica.",
    ctaDescription:
      "Contanos qué está pasando hoy en tu operación y qué necesitás mejorar. El lenguaje lo definimos juntos.",
  },
  en: {
    heroEyebrow: "Company",
    heroTitle: "Software engineering, without molds.",
    heroDescription:
      "We understand your business context, choose the technology that responds best and build the solution. We also modernize existing systems and take care of ongoing support.",
    heroCta: "Let's meet",
    whoLabel: "Who we are",
    approach: [
      {
        icon: MessageSquareText,
        title: "We listen first",
        text: "We understand the business, the constraints and the goals before proposing a solution.",
      },
      {
        icon: Layers,
        title: "We choose the stack",
        text: "We select current technologies and proven architectures, and adapt to what your operation already has.",
      },
      {
        icon: Code2,
        title: "We build to measure",
        text: "We design with your operation, your team and the system's future evolution in mind.",
      },
      {
        icon: RefreshCw,
        title: "We support and accompany",
        text: "We document, monitor and maintain so the solution stays useful as the business changes.",
      },
    ] satisfies ReadonlyArray<{ icon: LucideIcon; title: string; text: string }>,
    techLabel: "Tailored technology",
    techTitleLead: "We don't marry a technology. ",
    techTitleAccent: "We marry the problem.",
    techDescription:
      "We work with current technology and integrate with existing systems. If your platform needs to evolve, we modernize it, connect it with what you already use and automate what costs you time today.",
    identityLabel: "Identity",
    pillars: ["Mission", "Vision", "Philosophy"],
    valuesLabel: "Values",
    valuesTitle: "What underpins every decision.",
    methodLabel: "How we work",
    supportNote:
      "Monthly plan, clear scope and a team that already knows your system.",
    supportCta: "Ask about support",
    ctaTitle: "Let's turn a concrete need into a technology solution.",
    ctaDescription:
      "Tell us what is happening in your operation today and what you need to improve. We define the language together.",
  },
  pt: {
    heroEyebrow: "Sobre nós",
    heroTitle: "Engenharia de software, sem fórmulas prontas.",
    heroDescription:
      "Entendemos o contexto do seu negócio, escolhemos a tecnologia mais adequada e construímos a solução. Também modernizamos sistemas existentes e cuidamos do suporte contínuo.",
    heroCta: "Vamos nos conhecer",
    whoLabel: "Quem somos",
    approach: [
      {
        icon: MessageSquareText,
        title: "Ouvimos primeiro",
        text: "Entendemos o negócio, as restrições e os objetivos antes de propor uma solução.",
      },
      {
        icon: Layers,
        title: "Escolhemos a tecnologia",
        text: "Selecionamos tecnologias atuais e arquiteturas comprovadas, adaptando-nos ao que sua operação já utiliza.",
      },
      {
        icon: Code2,
        title: "Desenvolvemos sob medida",
        text: "Projetamos considerando sua operação, sua equipe e a evolução futura do sistema.",
      },
      {
        icon: RefreshCw,
        title: "Acompanhamos e damos suporte",
        text: "Documentamos, monitoramos e mantemos a solução útil conforme o negócio evolui.",
      },
    ] satisfies ReadonlyArray<{ icon: LucideIcon; title: string; text: string }>,
    techLabel: "Tecnologia sob medida",
    techTitleLead: "Não nos prendemos a uma tecnologia. ",
    techTitleAccent: "Nos comprometemos com o problema.",
    techDescription:
      "Trabalhamos com tecnologia atual e integramos sistemas existentes. Se sua plataforma precisa evoluir, nós a modernizamos, conectamos ao que você já utiliza e automatizamos tarefas que consomem seu tempo.",
    identityLabel: "Identidade",
    pillars: ["Missão", "Visão", "Filosofia"],
    valuesLabel: "Valores",
    valuesTitle: "O que sustenta cada decisão.",
    methodLabel: "Como trabalhamos",
    supportNote:
      "Plano mensal, escopo claro e uma equipe que já conhece seu sistema.",
    supportCta: "Consultar suporte",
    ctaTitle: "Vamos transformar uma necessidade em uma solução tecnológica.",
    ctaDescription:
      "Conte-nos o que acontece hoje na sua operação e o que precisa melhorar. Escolheremos a tecnologia juntos.",
  },
} as const;

type AboutPageProps = {
  locale?: Locale;
};

export function AboutPage({ locale = "es" }: AboutPageProps) {
  const t = copy[locale];
  const nosotros = getNosotros(locale);

  const pilares = [
    { icon: Target, title: t.pillars[0], text: nosotros.mision },
    { icon: Telescope, title: t.pillars[1], text: nosotros.vision },
    { icon: Compass, title: t.pillars[2], text: nosotros.filosofia },
  ] as const;

  return (
    <>
      <PageHero
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
        description={t.heroDescription}
        cta={t.heroCta}
        locale={locale}
      />

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -left-40 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-yellow)_8%,transparent),transparent_65%)] blur-2xl"
        />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="mono-label">{t.whoLabel}</p>
                <ScrollDrift className="mt-5" distance={9}>
                  <h2 className="display-title text-[clamp(2rem,3.4vw,3.25rem)]">
                    {nosotros.title}
                  </h2>
                </ScrollDrift>
                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                  {nosotros.intro}
                </p>
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted">
                    {nosotros.identidad}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="space-y-5 text-[0.975rem] leading-relaxed text-muted">
                  {nosotros.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {t.approach.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal key={item.title} delay={100 + index * 70} className="h-full">
                      <TiltCard className="h-full">
                        <article className="group tech-corners relative h-full overflow-hidden rounded-xl border border-line bg-surface/60 p-5 transition-colors duration-500 hover:border-line-strong">
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                            style={{
                              background:
                                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.06), transparent 65%)",
                            }}
                          />
                          <Icon
                            className="h-5 w-5 text-brand-yellow"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <h3 className="mt-4 text-sm font-semibold tracking-tight text-paper">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-[0.8275rem] leading-relaxed text-muted">
                            {item.text}
                          </p>
                        </article>
                      </TiltCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>

          <Reveal delay={100}>
            <div className="mt-20">
              <div className="flex flex-col gap-5 border-y border-line py-8 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mono-label">{t.techLabel}</p>
                  <p className="display-title mt-4 max-w-2xl text-[clamp(2rem,3.6vw,3.25rem)]">
                    {t.techTitleLead}
                    <span className="text-gradient">{t.techTitleAccent}</span>
                  </p>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-muted">
                  {t.techDescription}
                </p>
              </div>
              <TechMarquee
                items={getTecnologias(locale)}
                locale={locale}
                className="mt-2"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white/[0.015] py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="mono-label">{t.identityLabel}</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {pilares.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 80} className="h-full">
                  <TiltCard className="h-full">
                    <article className="tech-corners relative h-full overflow-hidden rounded-2xl border border-line bg-black/30 p-6">
                      <Icon className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
                      <h2 className="mt-5 text-lg font-semibold">{title}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                    </article>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="mono-label">{t.valuesLabel}</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em]">
                {t.valuesTitle}
              </h2>
            </Reveal>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
            {nosotros.valores.map((valor, index) => (
              <Reveal key={valor.title} delay={index * 50}>
                <article className="border-t border-line py-5">
                  <span className="font-mono text-[10px] text-brand-orange">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold">{valor.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {valor.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="mono-label">{t.methodLabel}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {nosotros.formaDeTrabajar.map((item, index) => (
              <Reveal key={item} delay={index * 50}>
                <article className="flex gap-4 rounded-xl border border-line p-5">
                  <span className="font-mono text-[10px] text-brand-yellow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-muted">{item}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-line bg-white/[0.015] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-40 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-yellow)_9%,transparent),transparent_65%)] blur-2xl"
        />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-black/30 text-brand-yellow">
                <LifeBuoy className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <p className="mono-label mt-6">{nosotros.soporte.eyebrow}</p>
              <h2 className="display-title mt-4 text-[clamp(2rem,3.4vw,3.25rem)]">
                {nosotros.soporte.title}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                {nosotros.soporte.description}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {nosotros.soporte.items.map((item, index) => (
                <Reveal key={item} delay={index * 60} className="h-full">
                  <li className="tech-corners relative flex h-full gap-3 overflow-hidden rounded-xl border border-line bg-black/30 p-4 text-[0.8275rem] leading-relaxed text-white/75">
                    <span className="font-mono text-[10px] text-brand-orange">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={120}>
              <div className="mt-6 flex flex-col gap-4 rounded-xl border border-brand-yellow/20 bg-brand-yellow/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  {t.supportNote}
                </p>
                <ButtonLink
                  href={localeHref(locale, "/contacto")}
                  className="shrink-0"
                >
                  {t.supportCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        title={t.ctaTitle}
        description={t.ctaDescription}
        locale={locale}
      />
    </>
  );
}
