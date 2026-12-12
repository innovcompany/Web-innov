import type { Metadata } from "next";

import { CareerForm } from "@/components/forms/career-form";
import { PageHero } from "@/components/pages/page-hero";

export const metadata: Metadata = {
  title: "Trabajá con nosotros",
  description:
    "Postulate para formar parte de INNOV.company y dejanos tus preguntas específicas.",
  alternates: { canonical: "/trabaja-con-nosotros" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Talento"
        title="Trabajá con nosotros"
        description="Contanos qué área te interesa, qué experiencia tenés y qué preguntas querés hacer. Luego podés adjuntar tu currículum en el chat."
        cta="Completar postulación"
        ctaHref="#postulacion"
      />

      <section id="postulacion" className="scroll-mt-24 py-24 sm:py-32">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
            <div>
              <p className="mono-label">Antes de enviar</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-paper">
                Prepará tu currículum
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                Seleccioná el archivo desde este formulario y completá tus datos.
                Al enviar se abrirá WhatsApp para que puedas adjuntar el
                currículum directamente en el chat.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                También podés dejar una pregunta específica sobre áreas,
                modalidad de trabajo, proyectos o proceso de selección.
              </p>
            </div>

            <CareerForm />
          </div>
        </div>
      </section>
    </>
  );
}
