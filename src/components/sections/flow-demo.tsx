"use client";

import { Check, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { SectionHeading } from "@/components/ui/section-heading";
import { flowCopy } from "@/content/flow-demo";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

const STEP_MS = 1100;

/** Simulación visual de un flujo automático. No envía ni procesa datos. */
export function FlowDemo({ locale }: { locale: Locale }) {
  const t = flowCopy[locale];
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(0);
  const [visible, setVisible] = useState(false);
  const steps = (t.scenarios[active] ?? t.scenarios[0]!).steps;
  const finished = done >= steps.length;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Avanza solo mientras la sección está en pantalla.
  useEffect(() => {
    if (!visible || done >= steps.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => setDone(reduced ? steps.length : done + 1),
      reduced ? 0 : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [visible, done, steps.length]);

  function play(index: number) {
    setActive(index);
    setDone(0);
  }

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-line py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-[0.16] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      <div className="shell relative">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={<>{t.title} <span className="text-gradient">{t.accent}</span></>}
          description={t.description}
        />

        <div className="tech-corners relative mt-10 overflow-hidden rounded-3xl border border-line bg-black/80 shadow-[0_40px_120px_-60px_color-mix(in_srgb,var(--color-brand-orange)_60%,transparent)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:px-6">
            <div role="group" aria-label={t.tabs} className="flex flex-wrap gap-2">
              {t.scenarios.map((scenario, index) => (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => play(index)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                    index === active ? "border-brand-yellow/50 bg-brand-yellow/10 text-paper" : "border-line text-muted hover:border-line-strong hover:text-paper",
                  )}
                >
                  {scenario.label}
                </button>
              ))}
            </div>
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-brand-yellow uppercase">
              <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full bg-brand-yellow", !finished && "animate-pulse-soft")} />
              {finished ? t.done : t.running}
            </span>
          </div>

          <ol className="flex flex-col p-5 sm:p-8 lg:flex-row lg:items-stretch">
            {steps.map((step, index) => {
              const complete = index < done;
              const current = index === done;
              return (
                <li key={`${active}-${step.log}`} className="flex flex-1 flex-col lg:flex-row lg:items-center">
                  <div
                    className={cn(
                      "relative w-full flex-1 self-stretch overflow-hidden rounded-2xl border p-5 transition-all duration-500",
                      complete && "border-brand-yellow/40 bg-brand-yellow/[0.06]",
                      current && "border-brand-orange bg-white/[0.04] shadow-[0_0_40px_-10px_color-mix(in_srgb,var(--color-brand-orange)_70%,transparent)]",
                      !complete && !current && "border-line bg-white/[0.015]",
                    )}
                  >
                    <span className={cn("flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs transition-colors duration-500", complete ? "bg-gradient-brand text-ink" : "border border-line-strong text-muted")}>
                      {complete ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-paper">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
                    {current && !finished ? (
                      <span
                        key={`${active}-${index}-load`}
                        aria-hidden="true"
                        style={{ animationDuration: `${STEP_MS}ms` }}
                        className="flow-bar-fill absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-brand"
                      />
                    ) : null}
                  </div>
                  {index < steps.length - 1 ? (
                    <span aria-hidden="true" className="relative mx-auto block h-8 w-0.5 shrink-0 overflow-hidden rounded-full bg-line-strong lg:h-0.5 lg:w-9">
                      {done > index + 1 ? (
                        <span className="absolute inset-0 bg-gradient-brand" />
                      ) : done === index + 1 ? (
                        <span
                          key={`${active}-${index}-${done}`}
                          style={{ animationDuration: `${STEP_MS}ms` }}
                          className="flow-bar-fill absolute inset-0 origin-top bg-gradient-brand shadow-[0_0_10px_color-mix(in_srgb,var(--color-brand-orange)_80%,transparent)] lg:origin-left"
                        />
                      ) : null}
                      {index === done - 1 && !finished ? <span className="flow-packet" /> : null}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col gap-4 border-t border-line p-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <ul aria-hidden="true" className="min-h-[5.5rem] font-mono text-[11px] leading-[1.375rem] text-muted">
              {steps.slice(0, done).map((step) => (
                <li key={step.log} className="animate-[fade-up_.4s_var(--ease-brand)]">
                  <span className="text-brand-yellow">✓</span> {step.log}
                </li>
              ))}
              {!finished ? <li className="animate-blink text-brand-orange">▍</li> : null}
            </ul>
            <div className="flex flex-col gap-2 sm:items-end">
              <button type="button" onClick={() => setDone(0)} className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-brand-yellow hover:text-paper">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {t.replay}
              </button>
              <p className="text-xs text-dim">{t.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
