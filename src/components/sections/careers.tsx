import { ArrowUpRight, FileText, MessageSquareText, Users } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export function Careers() {
  return (
    <section
      id="trabaja-con-nosotros"
      className="relative overflow-hidden border-t border-line py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[30rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(230,198,76,0.09),transparent_65%)] blur-3xl"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            eyebrow="Talento"
            title={
              <>
                Trabajá con <span className="text-gradient">nosotros.</span>
              </>
            }
            description="Si te interesa formar parte de un equipo que trabaja con criterio, aprendizaje continuo y proyectos reales, contanos quién sos."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Un equipo cercano",
              text: "Trabajamos con comunicación directa, responsabilidad compartida y decisiones claras.",
            },
            {
              icon: FileText,
              title: "Postulación simple",
              text: "Seleccioná tu currículum y compartí el área en la que te gustaría participar.",
            },
            {
              icon: MessageSquareText,
              title: "Preguntas específicas",
              text: "Podés consultar sobre perfiles, modalidades, procesos o cualquier duda del equipo.",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 80}>
                <article className="h-full rounded-2xl border border-line bg-white/[0.025] p-6">
                  <Icon className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-line bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Prepará tu currículum y contanos qué te gustaría hacer. Desde la
              página de postulación podés dejar tu pregunta específica.
            </p>
            <ButtonLink href="/trabaja-con-nosotros" className="shrink-0">
              Ir a la postulación
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
