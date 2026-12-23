"use client";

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
import { useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getServicios,
  servicioHref,
  type ServicioIconKey,
} from "@/content/servicios";
import { cn } from "@/lib/cn";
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
    eyebrow: "Servicios",
    titleLead: "Capacidad técnica para cada etapa de tu ",
    titleAccent: "proyecto.",
    description:
      "Desde un sitio institucional hasta un sistema de gestión completo. Elegimos la tecnología en función del problema, no al revés.",
    areas: "07 áreas de trabajo",
    includes: "Qué incluye",
    seeService: "Ver servicio",
    askService: "Consultar por este servicio",
  },
  en: {
    eyebrow: "Services",
    titleLead: "Technical capability for every stage of your ",
    titleAccent: "project.",
    description:
      "From an institutional website to a complete management system. We choose technology based on the problem, not the other way around.",
    areas: "07 areas of work",
    includes: "What's included",
    seeService: "View service",
    askService: "Ask about this service",
  },
  pt: {
    eyebrow: "Serviços",
    titleLead: "Capacidade técnica para cada etapa do seu ",
    titleAccent: "projeto.",
    description:
      "De um site institucional a um sistema de gestão completo. Escolhemos a tecnologia conforme o problema, e não o contrário.",
    areas: "07 áreas de atuação",
    includes: "O que inclui",
    seeService: "Ver serviço",
    askService: "Consultar sobre este serviço",
  },
} as const;

type ServicesProps = {
  locale?: Locale;
};

export function Services({ locale = "es" }: ServicesProps) {
  const t = copy[locale];
  const servicios = getServicios(locale);
  const [activeId, setActiveId] = useState<string>(servicios[0]?.id ?? "");

  const active = servicios.find((servicio) => servicio.id === activeId) ?? servicios[0];
  if (!active) return null;

  const ActiveIcon = icons[active.icon];

  return (
    <section id="servicios" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[30rem] w-[30rem] translate-x-1/3 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-red)_10%,transparent),transparent_65%)] blur-2xl"
      />

      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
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
            <span className="font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
              {t.areas}
            </span>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ul className="border-t border-line">
              {servicios.map((servicio, index) => {
                const Icon = icons[servicio.icon];
                const isActive = servicio.id === active.id;

                return (
                  <Reveal key={servicio.id} delay={index * 50}>
                    <li className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setActiveId(servicio.id)}
                        aria-expanded={isActive}
                        aria-controls={`panel-servicio-${servicio.id}`}
                        className={cn(
                          "group relative flex w-full items-start gap-4 px-1 py-5 text-left transition-colors duration-300 sm:gap-6 sm:px-3",
                          isActive
                            ? "bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-brand-yellow)_6%,transparent),transparent_60%)]"
                            : "hover:bg-white/[0.02]",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute top-0 bottom-0 left-0 w-px bg-gradient-brand transition-opacity duration-300",
                            isActive ? "opacity-100" : "opacity-0",
                          )}
                        />

                        <span
                          className={cn(
                            "mt-1 font-mono text-[10px] tracking-[0.16em] transition-colors",
                            isActive ? "text-brand-yellow" : "text-dim",
                          )}
                        >
                          {servicio.index}
                        </span>

                        <span className="flex-1">
                          <span
                            className={cn(
                              "flex items-center gap-2.5 font-display text-[1.1rem] font-medium tracking-[-0.02em] transition-colors sm:text-[1.3rem]",
                              isActive ? "text-paper" : "text-white/80 group-hover:text-paper",
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-4 w-4 shrink-0 transition-colors",
                                isActive ? "text-brand-orange" : "text-dim group-hover:text-muted",
                              )}
                              strokeWidth={1.7}
                              aria-hidden="true"
                            />
                            {servicio.title}
                          </span>
                          <span className="mt-1.5 block max-w-md text-[0.8275rem] leading-relaxed text-muted">
                            {servicio.short}
                          </span>
                        </span>

                        <ArrowUpRight
                          className={cn(
                            "mt-1 h-4 w-4 shrink-0 transition-all duration-300",
                            isActive
                              ? "translate-x-0 text-brand-yellow opacity-100"
                              : "-translate-x-1 text-dim opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        id={`panel-servicio-${servicio.id}`}
                        className="lg:hidden"
                      >
                        {isActive ? (
                          <div className="px-1 pb-6 sm:px-3">
                            <p className="text-[0.875rem] leading-relaxed text-muted">
                              {servicio.description}
                            </p>
                            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                              {servicio.entregables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-[0.8rem] text-white/70"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1 w-1 shrink-0 bg-brand-orange"
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {servicio.stack.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-dim"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div
                aria-live="polite"
                id={`panel-servicio-desktop-${active.id}`}
                className="relative overflow-hidden rounded-2xl border border-line bg-surface/70"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-brand"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-10 h-44 w-44 rounded-full bg-brand-orange/[0.09] blur-3xl"
                />

                <div key={`${locale}-${active.id}`} className="panel-swap relative p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                      <ActiveIcon
                        className="h-5 w-5 text-brand-yellow"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                      {active.index} / 07
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-paper">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
                    {active.description}
                  </p>

                  <h4 className="mono-label mt-7">{t.includes}</h4>
                  <ul className="mt-3 flex flex-col gap-2">
                    {active.entregables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.8275rem] text-white/75"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 bg-gradient-brand"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {active.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-dim"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-col gap-2">
                    <ButtonLink
                      href={servicioHref(locale, active)}
                      className="w-full px-5 py-3 text-[0.8125rem]"
                    >
                      {t.seeService}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink
                      href={localeHref(
                        locale,
                        `/contacto?servicio=${encodeURIComponent(active.id)}`,
                      )}
                      variant="outline"
                      className="w-full px-5 py-3 text-[0.8125rem]"
                    >
                      {t.askService}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
