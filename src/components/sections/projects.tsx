import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/visual/project-visual";
import { estadoLabel, getProyectos } from "@/content/proyectos";
import { localeHref, type Locale } from "@/lib/i18n";

const copy = {
  es: {
    eyebrow: "Proyectos",
    titleLead: "Productos ",
    titleAccent: "propios",
    titleTail: " y laboratorio.",
    description:
      "Construimos nuestros propios productos con el mismo estándar que aplicamos en cada cliente. Además, exploramos ideas en demos internas claramente identificadas.",
    badge: "Proyectos propios + demos",
    detail: "Ver detalle",
    detailAria: (title: string) => `Ver detalle de ${title}`,
    confidentiality: "Confidencialidad por defecto",
    confidentialityText:
      "No publicamos nombres, datos ni capturas de clientes. La confidencialidad es parte del servicio. Los proyectos que ves son nuestros: los construimos, los usamos y los mantenemos con el mismo estándar que ofrecemos.",
    cta: "Hablemos de tu proyecto",
  },
  en: {
    eyebrow: "Projects",
    titleLead: "Our own ",
    titleAccent: "products",
    titleTail: " and lab.",
    description:
      "We build our own products with the same standard we apply to every client. We also explore ideas in clearly labeled internal demos.",
    badge: "Own projects + demos",
    detail: "View details",
    detailAria: (title: string) => `View details of ${title}`,
    confidentiality: "Confidentiality by default",
    confidentialityText:
      "We do not publish client names, data or screenshots. Confidentiality is part of the service. The projects you see are ours: we build them, use them and maintain them with the same standard we offer.",
    cta: "Let's talk about your project",
  },
  pt: {
    eyebrow: "Projetos",
    titleLead: "Produtos ",
    titleAccent: "próprios",
    titleTail: " e laboratório.",
    description:
      "Desenvolvemos nossos próprios produtos com o mesmo padrão aplicado aos projetos de clientes. Também exploramos ideias em demonstrações internas claramente identificadas.",
    badge: "Projetos próprios + demonstrações",
    detail: "Ver detalhes",
    detailAria: (title: string) => `Ver detalhes de ${title}`,
    confidentiality: "Confidencialidade em primeiro lugar",
    confidentialityText:
      "Não publicamos nomes, dados ou capturas de clientes. A confidencialidade faz parte do serviço. Os projetos exibidos são nossos: desenvolvemos, utilizamos e mantemos cada um com o padrão que oferecemos.",
    cta: "Vamos conversar sobre seu projeto",
  },
} as const;

type ProjectsProps = {
  locale?: Locale;
};

export function Projects({ locale = "es" }: ProjectsProps) {
  const t = copy[locale];
  const proyectos = getProyectos(locale);

  return (
    <section id="proyectos" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-orange)_9%,transparent),transparent_65%)] blur-3xl"
      />

      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={t.eyebrow}
              align="center"
              title={
                <>
                  {t.titleLead}
                  <span className="text-gradient">{t.titleAccent}</span>
                  {t.titleTail}
                </>
              }
              description={t.description}
            />
          </Reveal>

          <Reveal delay={120}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-yellow" />
              {t.badge}
            </span>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((proyecto, index) => (
            <Reveal key={proyecto.slug} delay={index * 90} className="h-full">
              <TiltCard className="h-full">
                <article className="group tech-corners relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/50 transition-colors duration-500 hover:border-line-strong">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.08), transparent 65%)",
                    }}
                  />

                  <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
                    <ProjectVisual
                      preview={proyecto.preview}
                      accent={proyecto.accent}
                      locale={locale}
                      className="h-full w-full transition-transform duration-700 [transition-timing-function:var(--ease-brand)] group-hover:scale-[1.03]"
                    />

                    <span
                      className={`absolute top-3 right-3 z-10 rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase backdrop-blur ${
                        proyecto.estado === "propio"
                          ? "border-brand-yellow/30 bg-brand-yellow/10 text-brand-yellow"
                          : "border-white/10 bg-black/60 text-white/70"
                      }`}
                    >
                      {estadoLabel(locale, proyecto.estado)}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col p-5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
                      {proyecto.kicker}
                    </p>

                    <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.025em] text-paper">
                      {proyecto.title}
                    </h3>

                    <p className="mt-2.5 text-[0.8275rem] leading-relaxed text-muted">
                      {proyecto.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proyecto.capabilities.map((capability) => (
                        <span
                          key={capability}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] tracking-[0.06em] text-dim"
                        >
                          {capability}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-xs font-medium text-white/75 transition-colors group-hover:text-paper">
                        {t.detail}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-brand-orange/50 group-hover:text-brand-yellow">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <Link
                    href={localeHref(locale, `/proyectos/${proyecto.slug}`)}
                    className="absolute inset-0 z-30 rounded-2xl"
                    aria-label={t.detailAria(proyecto.title)}
                  />
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="tech-corners relative mt-10 flex flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium text-paper">
                  {t.confidentiality}
                </p>
                <p className="mt-1 max-w-xl text-[0.8275rem] leading-relaxed text-muted">
                  {t.confidentialityText}
                </p>
              </div>
            </div>

            <Link
              href={localeHref(locale, "/contacto")}
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brand-yellow"
            >
              {t.cta}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
