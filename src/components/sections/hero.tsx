import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { HeroCanvas } from "@/components/visual/hero-canvas";
import { ButtonLink } from "@/components/ui/button";
import { servicios } from "@/content/servicios";

const SYSTEM_LINES = [
  { key: "enfoque", value: "negocio → producto" },
  { key: "stack", value: "next · react · typescript" },
  { key: "calidad", value: "tipado · testeado · documentado" },
  { key: "entrega", value: "ciclos cortos y visibles" },
] as const;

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
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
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
              className="mt-7 text-[clamp(2.7rem,6.2vw,5.1rem)] leading-[0.98] font-semibold tracking-[-0.045em]"
            >
              Transformamos ideas en{" "}
              <span className="text-gradient">soluciones tecnológicas.</span>
            </h1>

            <p className="mt-7 max-w-lg text-[1.02rem] leading-relaxed text-muted sm:text-lg">
              Desarrollamos tecnología que impulsa negocios, optimiza procesos y
              conecta nuevas oportunidades.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/#servicios">
                Conocé nuestros servicios
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/#contacto" variant="outline">
                Hablemos de tu proyecto
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-12 flex items-center gap-3">
              <a
                href="#nosotros"
                aria-label="Bajar a la sección Quiénes somos"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-paper"
              >
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <span className="font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
                Desplazate para explorar
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="h-full w-full animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(230,198,76,0.22)_60deg,rgba(229,139,53,0.16)_140deg,transparent_240deg)] [mask-image:radial-gradient(circle,transparent_58%,black_59%,black_60%,transparent_61%)]" />
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-line bg-black/50 p-1 shadow-[0_40px_120px_-50px_rgba(229,139,53,0.45)] backdrop-blur-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/60 to-transparent"
              />

              <div className="rounded-[0.9rem] border border-white/[0.04] bg-[#08080a]/90">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-brand-red/70" aria-hidden="true" />
                    <span className="h-2 w-2 rounded-full bg-brand-orange/70" aria-hidden="true" />
                    <span className="h-2 w-2 rounded-full bg-brand-yellow/70" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-dim">
                    innov/system
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-brand-yellow">
                    v1.0
                  </span>
                </div>

                <div className="space-y-4 px-5 py-6">
                  <p className="font-mono text-[11px] text-dim">
                    <span className="text-brand-yellow">~/innov</span>{" "}
                    <span className="text-white/30">$</span>{" "}
                    <span className="text-paper">build --solucion</span>
                    <span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-brand-orange align-middle" />
                  </p>

                  <dl className="space-y-2.5 font-mono text-[11px]">
                    {SYSTEM_LINES.map((line) => (
                      <div
                        key={line.key}
                        className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/[0.06] pb-2.5 last:border-0 last:pb-0"
                      >
                        <dt className="text-dim">{line.key}</dt>
                        <dd className="text-right text-white/75">{line.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-brand-yellow" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                      Sistema operativo
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-white/[0.02] px-4 py-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-dim uppercase">
                Diseño + ingeniería
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-brand-yellow uppercase">
                un solo equipo
              </span>
            </div>
          </div>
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
