import {
  ArrowLeft,
  ArrowUpRight,
  FlaskConical,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { ProjectVisual } from "@/components/visual/project-visual";
import {
  datosLabel,
  estadoLabel,
  getProyectos,
  tipoLabel,
  type Proyecto,
} from "@/content/proyectos";
import { getSite } from "@/content/site";
import { localeHref, type Locale } from "@/lib/i18n";

const copy = {
  es: {
    breadcrumbAria: "Ruta de navegación",
    home: "Inicio",
    projects: "Proyectos",
    talk: "Hablemos de tu proyecto",
    back: "Volver a proyectos",
    approach: "El enfoque",
    scopeDemo: "Qué demuestra",
    scopeOwn: "Qué incluye",
    sheet: "Ficha",
    type: "Tipo",
    data: "Datos de la vista",
    capabilities: "Capacidades",
    stack: "Stack",
    demoNamespace:
      "Esta pieza forma parte del laboratorio interno de INNOV: una demostración con datos ficticios. No representa un cliente ni resultados reales.",
    ownNamespace:
      "Producto propio de INNOV. Lo diseñamos, lo construimos y lo mantenemos con el mismo estándar que aplicamos en cada proyecto. No expone datos de clientes.",
    demoAsk: "¿Querés ver una demo funcionando o adaptar esta idea a tu operación?",
    ownAsk: "¿Querés construir un producto similar para tu negocio?",
    call: "Coordinemos una llamada",
    others: "Otros proyectos",
  },
  en: {
    breadcrumbAria: "Breadcrumb",
    home: "Home",
    projects: "Projects",
    talk: "Let's talk about your project",
    back: "Back to projects",
    approach: "The approach",
    scopeDemo: "What it demonstrates",
    scopeOwn: "What it includes",
    sheet: "Fact sheet",
    type: "Type",
    data: "Preview data",
    capabilities: "Capabilities",
    stack: "Stack",
    demoNamespace:
      "This piece is part of INNOV's internal lab: a demonstration with fictional data. It does not represent a client or real results.",
    ownNamespace:
      "An INNOV own product. We design, build and maintain it with the same standard we apply to every project. It does not expose client data.",
    demoAsk: "Want to see a working demo or adapt this idea to your operation?",
    ownAsk: "Want to build a similar product for your business?",
    call: "Let's schedule a call",
    others: "Other projects",
  },
  pt: {
    breadcrumbAria: "Trilha de navegação",
    home: "Início",
    projects: "Projetos",
    talk: "Vamos conversar sobre seu projeto",
    back: "Voltar aos projetos",
    approach: "A abordagem",
    scopeDemo: "O que demonstra",
    scopeOwn: "O que inclui",
    sheet: "Ficha",
    type: "Tipo",
    data: "Dados da demonstração",
    capabilities: "Recursos",
    stack: "Tecnologias",
    demoNamespace:
      "Este projeto faz parte do laboratório interno da INNOV: uma demonstração com dados fictícios. Não representa um cliente nem resultados reais.",
    ownNamespace:
      "Produto próprio da INNOV. Nós o projetamos, desenvolvemos e mantemos com o mesmo padrão aplicado a cada projeto. Não expõe dados de clientes.",
    demoAsk:
      "Quer ver uma demonstração ou adaptar esta ideia à sua operação?",
    ownAsk: "Quer desenvolver um produto semelhante para seu negócio?",
    call: "Vamos agendar uma conversa",
    others: "Outros projetos",
  },
} as const;

type ProjectDetailProps = {
  proyecto: Proyecto;
  locale?: Locale;
};

export function ProjectDetail({ proyecto, locale = "es" }: ProjectDetailProps) {
  const t = copy[locale];
  const site = getSite(locale);
  const isDemo = proyecto.estado === "demo";
  const otros = getProyectos(locale)
    .filter((item) => item.slug !== proyecto.slug)
    .slice(0, 2);

  return (
    <article className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[30rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent),transparent_62%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.14] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="scan-beam" />
      </div>

      <div className="shell relative">
        <nav aria-label={t.breadcrumbAria}>
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-dim uppercase">
            <li>
              <Link
                href={localeHref(locale, "/")}
                className="transition-colors hover:text-paper"
              >
                {t.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={localeHref(locale, "/proyectos")}
                className="transition-colors hover:text-paper"
              >
                {t.projects}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white/70">
              {proyecto.title}
            </li>
          </ol>
        </nav>

        <Reveal variant="fade">
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/[0.08] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-brand-yellow uppercase">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              {estadoLabel(locale, proyecto.estado)}
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
              {proyecto.kicker}
            </span>
          </div>
        </Reveal>

        <ScrollDrift className="mt-6" from={14} to={-10}>
          <TextReveal
            as="h1"
            priority
            text={proyecto.title}
            className="max-w-3xl text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
          />
        </ScrollDrift>

        <Reveal variant="up" delay={160}>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-lg">
            {proyecto.summary}
          </p>
        </Reveal>

        <Reveal variant="scale" delay={260}>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={localeHref(locale, "/contacto")}>
              {t.talk}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={localeHref(locale, "/proyectos")}
              variant="outline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.back}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal variant="blur" delay={120}>
          <div className="tech-corners relative mt-12 overflow-hidden rounded-2xl border border-line">
            <ProjectVisual
              preview={proyecto.preview}
              accent={proyecto.accent}
              className="aspect-[16/10] w-full sm:aspect-[16/8]"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal variant="fade">
              <h2 className="mono-label">{t.approach}</h2>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-muted">
                {proyecto.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal variant="fade" delay={120}>
              <h2 className="mono-label mt-12">
                {isDemo ? t.scopeDemo : t.scopeOwn}
              </h2>
            </Reveal>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {proyecto.demoScope.map((item, index) => (
                <Reveal key={item} delay={index * 60} className="h-full">
                  <li className="tech-corners relative flex h-full gap-3 overflow-hidden rounded-xl border border-line bg-white/[0.02] p-4 text-[0.8275rem] leading-relaxed text-white/75">
                    <span className="font-mono text-[10px] text-brand-orange">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal variant="right" delay={120} className="lg:col-span-4">
            <aside>
              <div className="tech-corners relative rounded-2xl border border-line bg-surface/60 p-6">
                <h2 className="mono-label">{t.sheet}</h2>

                <dl className="mt-5 flex flex-col gap-4 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <dt className="text-dim">{t.type}</dt>
                    <dd className="text-right text-white/80">
                      {tipoLabel(locale, proyecto.estado)}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <dt className="text-dim">{t.data}</dt>
                    <dd className="text-right text-white/80">
                      {datosLabel(locale, proyecto.datos)}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <dt className="text-dim">{t.capabilities}</dt>
                    <dd className="text-right text-white/80">
                      {proyecto.capabilities.join(" · ")}
                    </dd>
                  </div>
                  {proyecto.stack.length > 0 ? (
                    <div>
                      <dt className="text-dim">{t.stack}</dt>
                      <dd className="mt-3 flex flex-wrap justify-end gap-1.5">
                        {proyecto.stack.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-white/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-white/[0.02] p-5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                  aria-hidden="true"
                />
                <p className="text-[0.78rem] leading-relaxed text-muted">
                  {isDemo ? t.demoNamespace : t.ownNamespace}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-5">
                <p className="text-[0.78rem] leading-relaxed text-muted">
                  {isDemo ? t.demoAsk : t.ownAsk}
                </p>
                <Link
                  href={localeHref(locale, "/contacto")}
                  className="group mt-3 inline-flex items-center gap-2 text-sm font-medium text-brand-yellow"
                >
                  {t.call}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>

        {otros.length > 0 ? (
          <Reveal className="mt-20 border-t border-line pt-10">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-lg font-medium tracking-tight text-paper">
                {t.others}
              </h2>
              <span className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
                {site.name}
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {otros.map((item) => (
                <Link
                  key={item.slug}
                  href={localeHref(locale, `/proyectos/${item.slug}`)}
                  className="group tech-corners relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-white/[0.02] px-5 py-4 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
                >
                  <span>
                    <span className="block font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                      {item.kicker}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-paper">
                      {item.title}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-yellow"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
