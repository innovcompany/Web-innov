"use client";

import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProceso } from "@/content/proceso";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

const copy = {
  es: {
    eyebrow: "Metodología",
    titleLead: "Un proceso claro, de la idea a la ",
    titleAccent: "evolución.",
    description:
      "Cinco etapas que ordenan el trabajo y reducen el riesgo de construir algo que no se necesita.",
    current: "Etapa actual",
    stagesAria: "Etapas del proceso",
  },
  en: {
    eyebrow: "Methodology",
    titleLead: "A clear process, from idea to ",
    titleAccent: "evolution.",
    description:
      "Five stages that organize the work and reduce the risk of building something that isn't needed.",
    current: "Current stage",
    stagesAria: "Process stages",
  },
  pt: {
    eyebrow: "Metodologia",
    titleLead: "Um processo claro, da ideia à ",
    titleAccent: "evolução.",
    description:
      "Cinco etapas que organizam o trabalho e reduzem o risco de construir algo desnecessário.",
    current: "Etapa atual",
    stagesAria: "Etapas do processo",
  },
} as const;

type ProcessProps = {
  locale?: Locale;
};

export function Process({ locale = "es" }: ProcessProps) {
  const t = copy[locale];
  const proceso = getProceso(locale);
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const steps = proceso
      .map((paso) => document.getElementById(`paso-${paso.index}`))
      .filter((element): element is HTMLElement => Boolean(element));

    if (steps.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number(entry.target.getAttribute("data-index"));
          if (Number.isFinite(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    for (const step of steps) observer.observe(step);

    return () => observer.disconnect();
  }, [proceso]);

  const current = proceso[active] ?? proceso[0];

  const goTo = (index: number) => {
    const step = proceso[index];
    if (!step) return;
    document
      .getElementById(`paso-${step.index}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="metodologia" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-yellow)_8%,transparent),transparent_65%)] blur-2xl"
      />

      <div ref={containerRef} className="shell relative">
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

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="hidden lg:col-span-4 lg:block">
            <Reveal variant="left" className="sticky top-28">
              <p className="mono-label">{t.current}</p>

              <div className="mt-5 flex items-end gap-3">
                <span className="text-gradient font-display text-[5.5rem] leading-none font-semibold tracking-[-0.06em]">
                  {current?.index}
                </span>
                <span className="mb-3 font-mono text-xs text-dim">/ 05</span>
              </div>

              <p className="mt-4 text-xl font-medium tracking-[-0.02em] text-paper">
                {current?.title}
              </p>

              <div className="mt-6 flex gap-1.5">
                {proceso.map((paso, index) => (
                  <span
                    key={paso.index}
                    aria-hidden="true"
                    className={cn(
                      "h-0.5 flex-1 rounded-full transition-colors duration-500",
                      index <= active ? "bg-gradient-brand" : "bg-white/10",
                    )}
                  />
                ))}
              </div>

              <nav aria-label={t.stagesAria} className="mt-8">
                <ul className="flex flex-col gap-1">
                  {proceso.map((paso, index) => {
                    const isActive = index === active;

                    return (
                      <li key={paso.index}>
                        <button
                          type="button"
                          onClick={() => goTo(index)}
                          className={cn(
                            "group flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors duration-300",
                            isActive ? "bg-white/[0.04]" : "hover:bg-white/[0.02]",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full transition-all duration-300",
                              isActive
                                ? "scale-125 bg-brand-yellow"
                                : "bg-white/20 group-hover:bg-white/40",
                            )}
                          />
                          <span
                            className={cn(
                              "font-mono text-[10px] tracking-[0.12em] transition-colors",
                              isActive ? "text-brand-yellow" : "text-dim",
                            )}
                          >
                            {paso.index}
                          </span>
                          <span
                            className={cn(
                              "text-sm transition-colors",
                              isActive ? "text-paper" : "text-muted group-hover:text-white/80",
                            )}
                          >
                            {paso.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative">
              <span
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[0.9rem] w-px bg-gradient-to-b from-brand-yellow/40 via-brand-orange/25 to-transparent sm:left-[1.15rem]"
              />

              {proceso.map((paso, index) => (
                <li key={paso.index} className="relative pb-10 pl-10 last:pb-0 sm:pl-14">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 left-0 flex h-7 w-7 items-center justify-center rounded-full border bg-ink transition-colors duration-500 sm:h-9 sm:w-9",
                      index <= active
                        ? "border-brand-yellow/50 text-brand-yellow"
                        : "border-line text-dim",
                    )}
                  >
                    <span className="font-mono text-[9px] tracking-[0.04em]">
                      {paso.index}
                    </span>
                  </span>

                  <Reveal variant="up" delay={index * 60}>
                    <article
                      id={`paso-${paso.index}`}
                      data-index={index}
                      className={cn(
                        "group tech-corners relative scroll-mt-32 overflow-hidden rounded-xl border p-5 transition-colors duration-500 sm:p-6",
                        index === active
                          ? "border-line-strong bg-white/[0.03]"
                          : "border-line bg-transparent",
                      )}
                    >
                      <h3 className="font-display text-xl font-medium tracking-[-0.025em] text-paper sm:text-2xl">
                        {paso.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-brand-yellow/90">
                        {paso.summary}
                      </p>

                      <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
                        {paso.detail}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {paso.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-line bg-black/30 px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] text-white/60"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
