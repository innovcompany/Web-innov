import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { HeroCanvas } from "@/components/visual/hero-canvas";
import { HeroSidePanel } from "@/components/visual/hero-side-panel";
import { HeroSystemPanel } from "@/components/visual/hero-system-panel";
import { ButtonLink } from "@/components/ui/button";
import { servicios } from "@/content/servicios";

const marqueeItems = servicios.map((servicio) => servicio.title);

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-32 pb-14 sm:pt-36 lg:pt-40 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.22] [mask-image:radial-gradient(ellipse_at_50%_35%,black_10%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,139,53,0.16),transparent_62%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(201,35,40,0.14),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,black_5%,transparent_70%)]"
      >
        <div className="absolute inset-0 opacity-70">
          <HeroCanvas />
        </div>
      </div>

      <div className="shell relative">
        <div className="max-w-6xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-brand"
              />
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">
                Desarrollo de software
              </span>
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-dim uppercase sm:inline">
              Argentina · Proyectos remotos
            </span>
          </div>

          <h1
            id="hero-title"
            className="display-title mt-7 max-w-6xl text-[clamp(2.7rem,5vw,4.8rem)]"
          >
            Transformamos ideas en{" "}
            <span className="text-gradient">soluciones tecnológicas.</span>
          </h1>

          <p className="mt-7 max-w-3xl text-[1.02rem] leading-relaxed text-muted sm:text-lg">
            Desarrollamos tecnología que impulsa negocios, optimiza procesos y
            conecta nuevas oportunidades.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/servicios">
              Conocé nuestros servicios
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink
              href="/contacto"
              className="sm:ml-auto"
            >
              Hablemos de tu proyecto
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
          </div>

          <div className="mt-12 flex items-center gap-3">
            <a
              href="/empresa"
              aria-label="Conocer la empresa"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-paper"
            >
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <span className="font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
              Conocé INNOV.company
            </span>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-stretch">
          <HeroSystemPanel />
          <HeroSidePanel />
        </div>
      </div>

      <div className="relative mt-16 sm:mt-20">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-line-strong to-transparent" />
        <div className="mask-fade-x overflow-hidden py-5">
          <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? "true" : undefined}
                className="flex items-center gap-10"
              >
                {marqueeItems.map((item) => (
                  <li key={`${copy}-${item}`} className="flex items-center gap-10">
                    <span className="font-mono text-[11px] tracking-[0.24em] text-dim uppercase">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rotate-45 bg-gradient-brand"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      </div>
    </section>
  );
}
