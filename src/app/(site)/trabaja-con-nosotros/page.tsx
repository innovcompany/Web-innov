import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Clock3,
  MapPin,
  Sparkles,
} from "lucide-react";

import { CareerForm } from "@/components/forms/career-form";
import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TiltCard } from "@/components/motion/tilt-card";
import { PageHero } from "@/components/pages/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  busquedas,
  procesoSeleccion,
  valoresEquipo,
} from "@/content/carreras";

export const metadata: Metadata = {
  title: "Trabajá con nosotros",
  description:
    "Búsquedas abiertas en INNOV.company. Conocé los perfiles que estamos buscando y postulate para formar parte del equipo.",
  alternates: { canonical: "/trabaja-con-nosotros" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Talento"
        title="Construí software que resuelve problemas reales."
        description="Buscamos personas curiosas, con criterio y ganas de aprender. No hace falta encajar en una lista cerrada de tecnologías: nos adaptamos al problema y al equipo."
        cta="Ver búsquedas"
        ctaHref="#busquedas"
      />

      <section
        id="busquedas"
        className="scroll-mt-24 border-b border-line py-20 sm:py-28"
      >
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Búsquedas abiertas"
                title="Perfiles que nos interesan hoy."
                description="Buscamos distintos niveles y recorridos. Si no ves tu rol exacto, también podés dejar una postulación espontánea."
              />
            </Reveal>

            <Reveal delay={100}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 animate-pulse-soft rounded-full bg-brand-yellow"
                />
                Postulaciones abiertas
              </span>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {busquedas.map((busqueda, index) => (
              <Reveal key={busqueda.id} delay={index * 70} className="h-full">
                <TiltCard className="h-full">
                  <article className="group tech-corners relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white/[0.02] p-6 transition-colors duration-500 hover:border-line-strong">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.07), transparent 65%)",
                      }}
                    />

                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-black/30 text-brand-yellow">
                        <BriefcaseBusiness
                          className="h-4 w-4"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-dim uppercase">
                        {busqueda.area}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-paper">
                      {busqueda.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {busqueda.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {busqueda.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] tracking-[0.06em] text-dim"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-dim">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {busqueda.modality}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                          {busqueda.seniority}
                        </span>
                      </span>

                      <a
                        href="#postulacion"
                        className="inline-flex items-center gap-2 text-xs font-medium text-brand-yellow"
                      >
                        Postularme
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="tech-corners relative mt-6 flex flex-col gap-5 overflow-hidden rounded-2xl border border-line bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-3">
                <Sparkles
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-paper">
                    ¿No ves tu perfil exacto?
                  </p>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                    También recibimos postulaciones espontáneas. Contanos qué te
                    gustaría hacer y qué podés aportar al equipo.
                  </p>
                </div>
              </div>
              <ButtonLink href="#postulacion" className="shrink-0">
                Postulación espontánea
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-40 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,139,53,0.09),transparent_65%)] blur-2xl"
        />
        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mono-label">Proceso</p>
              <ScrollDrift className="mt-5" distance={9}>
                <h2 className="display-title text-[clamp(2rem,3.4vw,3.25rem)]">
                  Sin pruebas sorpresa.
                </h2>
              </ScrollDrift>
              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                Queremos conocer cómo pensás, qué te interesa y cómo trabajás en
                equipo. También queremos que vos sepas cómo trabajamos nosotros.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {valoresEquipo.map((valor) => (
                  <li
                    key={valor}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted"
                  >
                    <Check
                      className="h-3.5 w-3.5 text-brand-yellow"
                      aria-hidden="true"
                    />
                    {valor}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative border-t border-line">
              {procesoSeleccion.map((paso, index) => (
                <Reveal key={paso.title} delay={index * 70}>
                  <li className="flex gap-5 border-b border-line py-5 sm:gap-7">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-brand-orange">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-paper">
                        {paso.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {paso.detail}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="postulacion"
        className="scroll-mt-24 border-t border-line bg-white/[0.015] py-24 sm:py-28"
      >
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
            <div>
              <Reveal>
                <p className="mono-label">Postulación</p>
                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-paper">
                  Contanos quién sos.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                  Completá tus datos, elegí el área que te interesa y adjuntá tu
                  currículum. Al enviar se abre WhatsApp para que lo adjuntes
                  directamente en el chat.
                </p>
              </Reveal>

              <Reveal delay={100}>
                <ul className="mt-7 flex flex-col gap-3">
                  {[
                    "No hace falta tener todo el recorrido definido.",
                    "Valoramos criterio, curiosidad y comunicación clara.",
                    "Podés dejar una pregunta sobre el rol o el proceso.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <CareerForm />
          </div>
        </div>
      </section>
    </>
  );
}
