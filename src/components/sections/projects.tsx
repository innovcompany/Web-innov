import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/visual/project-visual";
import { proyectos } from "@/content/proyectos";

export function Projects() {
  return (
    <section id="proyectos" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,139,53,0.09),transparent_65%)] blur-3xl"
      />

      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Proyectos"
              align="center"
              title={
                <>
                  Laboratorio <span className="text-gradient">INNOV</span>
                </>
              }
              description="Demostraciones propias donde exploramos interfaces, flujos y arquitecturas. Casos de clientes: sólo con autorización expresa."
            />
          </Reveal>

          <Reveal delay={120}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-yellow" />
              Datos ficticios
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
                      className="h-full w-full transition-transform duration-700 [transition-timing-function:var(--ease-brand)] group-hover:scale-[1.03]"
                    />

                    <span className="absolute top-3 right-3 z-10 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-white/70 uppercase backdrop-blur">
                      {proyecto.estado}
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
                        Ver detalle
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-brand-orange/50 group-hover:text-brand-yellow">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/proyectos/${proyecto.slug}`}
                    className="absolute inset-0 z-30 rounded-2xl"
                    aria-label={`Ver detalle de ${proyecto.title}`}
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
                <p className="text-sm font-medium text-paper">Sobre los casos reales</p>
                <p className="mt-1 max-w-xl text-[0.8275rem] leading-relaxed text-muted">
                  No publicamos nombres, métricas ni capturas de clientes sin
                  autorización. Si querés conocer trabajos concretos, podemos
                  compartirlos en una conversación privada.
                </p>
              </div>
            </div>

            <Link
              href="/contacto"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brand-yellow"
            >
              Conversemos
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
