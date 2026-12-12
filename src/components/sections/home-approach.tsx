import {
  ArrowUpRight,
  Compass,
  Layers,
  MessageSquareText,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechMarquee } from "@/components/visual/tech-marquee";
import { tecnologias } from "@/content/tecnologias";

type Destino = {
  href: string;
  kicker: string;
  title: string;
  text: string;
  icon: LucideIcon;
};

const destinos: readonly Destino[] = [
  {
    href: "/empresa",
    kicker: "Empresa",
    title: "Quiénes somos y cómo pensamos.",
    text: "Un equipo de ingeniería que primero entiende el negocio y después elige la tecnología.",
    icon: Compass,
  },
  {
    href: "/servicios",
    kicker: "Capacidades",
    title: "Lo que podemos construir para vos.",
    text: "Productos, sistemas e integraciones que se adaptan a tu operación, no al revés.",
    icon: Layers,
  },
  {
    href: "/metodologia",
    kicker: "Metodología",
    title: "De la idea a la evolución.",
    text: "Un proceso claro, con entregas visibles y decisiones documentadas en cada etapa.",
    icon: Workflow,
  },
  {
    href: "/contacto",
    kicker: "Hablemos",
    title: "Contanos qué necesitás resolver.",
    text: "No hace falta que tengas el alcance definido. Empezamos por entender el problema.",
    icon: MessageSquareText,
  },
] as const;

export function HomeApproach() {
  return (
    <section className="relative overflow-hidden border-t border-line py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(230,198,76,0.09),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[24rem] w-[24rem] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(201,35,40,0.1),transparent_65%)] blur-2xl"
      />

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Cómo pensamos"
                title={
                  <>
                    Tu problema no tiene que encajar en una{" "}
                    <span className="text-gradient">categoría.</span>
                  </>
                }
                description="No vendemos un servicio cerrado ni tenemos un stack único. Entendemos el contexto, elegimos las herramientas y construimos la solución que mejor responda a tu negocio."
              />
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
                <span
                  aria-hidden="true"
                  className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow"
                />
                <p className="text-sm leading-relaxed text-muted">
                  Si tu sistema actual está en Java, .NET, PHP, Python o algo que
                  ya nadie recuerda: lo entendemos, lo integramos y lo hacemos
                  evolucionar.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {destinos.map((destino, index) => {
                const Icon = destino.icon;
                const destacado = index === 3;

                return (
                  <Reveal key={destino.href} delay={index * 80} className="h-full">
                    <TiltCard className="h-full">
                      <Link
                        href={destino.href}
                        className={`group tech-corners relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-colors duration-500 hover:border-line-strong sm:p-6 ${
                          destacado
                            ? "border-brand-yellow/20 bg-brand-yellow/[0.04]"
                            : "border-line bg-white/[0.02]"
                        }`}
                      >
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
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.16em] text-dim">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <p className="mono-label mt-6">{destino.kicker}</p>
                        <h3 className="mt-2 text-lg font-semibold tracking-[-0.025em] text-paper">
                          {destino.title}
                        </h3>
                        <p className="mt-2.5 text-[0.8275rem] leading-relaxed text-muted">
                          {destino.text}
                        </p>

                        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-medium text-brand-yellow">
                          Explorar
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-20 sm:mt-24">
          <Reveal>
            <ScrollDrift distance={10}>
              <div className="flex flex-col gap-5 border-y border-line py-8 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mono-label">Sin stack fijo</p>
                  <TextReveal
                    as="p"
                    text={[
                      { text: "Si se puede programar," },
                      {
                        text: "podemos construirlo.",
                        className: "text-gradient",
                      },
                    ]}
                    className="display-title mt-4 max-w-2xl text-[clamp(2rem,3.6vw,3.25rem)]"
                  />
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-muted">
                  El lenguaje, la plataforma y la arquitectura se definen en
                  función del problema. No al revés.
                </p>
              </div>
            </ScrollDrift>
          </Reveal>

          <TechMarquee items={tecnologias} className="mt-2" />
        </div>
      </div>
    </section>
  );
}
