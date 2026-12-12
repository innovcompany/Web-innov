import type { Metadata } from "next";
import {
  Code2,
  Compass,
  Layers,
  MessageSquareText,
  RefreshCw,
  Sparkles,
  Target,
  Telescope,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TiltCard } from "@/components/motion/tilt-card";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { TechMarquee } from "@/components/visual/tech-marquee";
import { nosotros } from "@/content/nosotros";
import { tecnologias } from "@/content/tecnologias";

export const metadata: Metadata = {
  title: "Empresa",
  description:
    "Conocé la identidad, misión, visión y forma de trabajo de INNOV.company: ingeniería de software a medida, sin un stack único.",
  alternates: { canonical: "/empresa" },
};

const pilares = [
  { icon: Target, title: "Misión", text: nosotros.mision },
  { icon: Telescope, title: "Visión", text: nosotros.vision },
  { icon: Compass, title: "Filosofía", text: nosotros.filosofia },
] as const;

const enfoque = [
  {
    icon: MessageSquareText,
    title: "Escuchamos primero",
    text: "Entendemos el negocio, las restricciones y los objetivos antes de proponer una solución.",
  },
  {
    icon: Layers,
    title: "Elegimos el stack",
    text: "Trabajamos con el lenguaje y la arquitectura que mejor respondan al problema, no con uno fijo.",
  },
  {
    icon: Code2,
    title: "Construimos a medida",
    text: "Diseñamos pensando en tu operación, en tu equipo y en cómo va a evolucionar el sistema.",
  },
  {
    icon: RefreshCw,
    title: "Acompañamos la evolución",
    text: "Documentamos y mantenemos para que la solución siga siendo útil cuando el negocio cambie.",
  },
] as const;

export default function EmpresaPage() {
  return (
    <>
      <PageHero
        eyebrow="Empresa"
        title="Ingeniería de software, sin moldes."
        description="No tenemos un catálogo rígido de servicios ni un stack único. Entendemos el contexto de tu negocio y construimos la solución que mejor responde, con el lenguaje y la arquitectura que hagan falta."
        cta="Conozcámonos"
      />

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -left-40 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(230,198,76,0.08),transparent_65%)] blur-2xl"
        />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="mono-label">Quiénes somos</p>
                <ScrollDrift className="mt-5" distance={9}>
                  <h2 className="display-title text-[clamp(2rem,3.4vw,3.25rem)]">
                    {nosotros.title}
                  </h2>
                </ScrollDrift>
                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                  {nosotros.intro}
                </p>
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted">
                    {nosotros.identidad}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="space-y-5 text-[0.975rem] leading-relaxed text-muted">
                  {nosotros.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {enfoque.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal key={item.title} delay={100 + index * 70} className="h-full">
                      <TiltCard className="h-full">
                        <article className="group tech-corners relative h-full overflow-hidden rounded-xl border border-line bg-surface/60 p-5 transition-colors duration-500 hover:border-line-strong">
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                            style={{
                              background:
                                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.06), transparent 65%)",
                            }}
                          />
                          <Icon
                            className="h-5 w-5 text-brand-yellow"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <h3 className="mt-4 text-sm font-semibold tracking-tight text-paper">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-[0.8275rem] leading-relaxed text-muted">
                            {item.text}
                          </p>
                        </article>
                      </TiltCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>

          <Reveal delay={100}>
            <div className="mt-20">
              <div className="flex flex-col gap-5 border-y border-line py-8 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mono-label">Stack agnóstico</p>
                  <p className="display-title mt-4 max-w-2xl text-[clamp(2rem,3.6vw,3.25rem)]">
                    No nos casamos con una tecnología.{" "}
                    <span className="text-gradient">Nos casamos con el problema.</span>
                  </p>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-muted">
                  Si tu sistema actual está en Java, .NET, PHP, Python o algo que
                  ya nadie recuerda, lo entendemos, lo integramos y lo hacemos
                  evolucionar.
                </p>
              </div>
              <TechMarquee items={tecnologias} className="mt-2" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white/[0.015] py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="mono-label">Identidad</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {pilares.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 80} className="h-full">
                  <TiltCard className="h-full">
                    <article className="tech-corners relative h-full overflow-hidden rounded-2xl border border-line bg-black/30 p-6">
                      <Icon className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
                      <h2 className="mt-5 text-lg font-semibold">{title}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                    </article>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="mono-label">Valores</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em]">
                Lo que sostiene cada decisión.
              </h2>
            </Reveal>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
            {nosotros.valores.map((valor, index) => (
              <Reveal key={valor.title} delay={index * 50}>
                <article className="border-t border-line py-5">
                  <span className="font-mono text-[10px] text-brand-orange">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold">{valor.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {valor.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="mono-label">Forma de trabajar</p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {nosotros.formaDeTrabajar.map((item, index) => (
              <Reveal key={item} delay={index * 50}>
                <article className="flex gap-4 rounded-xl border border-line p-5">
                  <span className="font-mono text-[10px] text-brand-yellow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-muted">{item}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Convirtamos una necesidad concreta en una solución tecnológica."
        description="Contanos qué está pasando hoy en tu operación y qué necesitás mejorar. El lenguaje lo definimos juntos."
      />
    </>
  );
}
