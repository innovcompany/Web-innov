import {
  ArrowUpRight,
  Code2,
  Compass,
  GitBranch,
  LayoutDashboard,
  Plug,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import {
  getServicios,
  servicioHref,
  type ServicioIconKey,
} from "@/content/servicios";
import { localeHref, type Locale } from "@/lib/i18n";

const icons: Record<ServicioIconKey, LucideIcon> = {
  code: Code2,
  layers: LayoutDashboard,
  workflow: Workflow,
  plug: Plug,
  git: GitBranch,
  shield: ShieldCheck,
  compass: Compass,
};

const copy = {
  es: {
    eyebrow: "Capacidades",
    title: "Siete formas de empezar.",
    titleDim: " Una sola lógica: resolver el problema.",
    badge: "Tecnología a medida",
    detail: "Conocer el servicio",
    serviceOf: (index: number, total: number) =>
      `Servicio ${index} de ${total}`,
    note: "¿Tu necesidad no aparece en esta lista? También trabajamos en proyectos que combinan varias de estas capacidades o que requieren un abordaje distinto.",
    cta: "Contanos el caso",
  },
  en: {
    eyebrow: "Capabilities",
    title: "Seven ways to start.",
    titleDim: " One single logic: solve the problem.",
    badge: "Tailored technology",
    detail: "View service",
    serviceOf: (index: number, total: number) =>
      `Service ${index} of ${total}`,
    note: "Your need isn't on this list? We also work on projects that combine several of these capabilities or require a different approach.",
    cta: "Tell us about it",
  },
  pt: {
    eyebrow: "Capacidades",
    title: "Sete formas de começar.",
    titleDim: " Uma só lógica: resolver o problema.",
    badge: "Tecnologia sob medida",
    detail: "Conhecer o serviço",
    serviceOf: (index: number, total: number) =>
      `Serviço ${index} de ${total}`,
    note: "Sua necessidade não está nesta lista? Também desenvolvemos projetos que combinam várias dessas capacidades ou exigem uma abordagem diferente.",
    cta: "Conte-nos o caso",
  },
} as const;

type ServicesOverviewProps = {
  locale?: Locale;
};

export function ServicesOverview({ locale = "es" }: ServicesOverviewProps) {
  const t = copy[locale];
  const servicios = getServicios(locale);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-yellow)_7%,transparent),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[24rem] w-[24rem] translate-x-1/3 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-red)_8%,transparent),transparent_65%)] blur-2xl"
      />

      <div className="shell relative">
        <Reveal variant="fade">
          <div className="flex flex-col justify-between gap-5 border-b border-line pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="mono-label">{t.eyebrow}</p>
              <p className="mt-4 max-w-2xl font-display text-2xl font-medium tracking-[-0.03em] text-paper sm:text-3xl">
                {t.title}
                <span className="text-dim">{t.titleDim}</span>
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
              <span
                aria-hidden="true"
                className="h-1 w-1 animate-pulse-soft rounded-full bg-brand-yellow"
              />
              {t.badge}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {servicios.map((servicio, index) => {
            const Icon = icons[servicio.icon];
            return (
              <Reveal key={servicio.id} delay={index * 70} className="h-full">
                <TiltCard className="h-full">
                  <article className="group tech-corners relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white/[0.02] p-6 transition-colors hover:border-line-strong sm:p-7">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.06), transparent 65%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100"
                    />
                    <div className="relative flex items-start justify-between gap-5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-black/30">
                        <Icon
                          className="h-5 w-5 text-brand-yellow"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-dim">
                        {servicio.index}
                      </span>
                    </div>
                    <h2 className="relative mt-6 text-xl font-semibold tracking-[-0.025em]">
                      {servicio.title}
                    </h2>
                    <p className="relative mt-3 text-sm leading-relaxed text-muted">
                      {servicio.description}
                    </p>
                    <ul className="relative mt-5 flex flex-col gap-2">
                      {servicio.entregables.slice(0, 3).map((item) => (
                        <li key={item} className="flex gap-2 text-xs text-white/70">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 bg-brand-orange"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={servicioHref(locale, servicio)}
                      className="relative mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-brand-yellow"
                    >
                      {t.detail}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <span className="sr-only">
                      {t.serviceOf(index + 1, servicios.length)}
                    </span>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="tech-corners mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-2xl text-sm leading-relaxed text-muted">
              {t.note}
            </p>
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
