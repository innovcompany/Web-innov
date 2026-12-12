import type { Metadata } from "next";

import { PageHero } from "@/components/pages/page-hero";
import { PageCta } from "@/components/pages/page-cta";
import { Process } from "@/components/sections/process";

export const metadata: Metadata = {
  title: "Metodología",
  description:
    "Conocé el proceso de análisis, planificación, desarrollo, implementación y soporte de INNOV.company.",
  alternates: { canonical: "/metodologia" },
};

export default function MetodologiaPage() {
  return (
    <>
      <PageHero
        eyebrow="Metodología"
        title="Una necesidad empresarial se convierte en una solución concreta."
        description="Trabajamos con cinco etapas claras para reducir incertidumbre, validar decisiones y mantener visible el estado del proyecto."
      />
      <Process />
      <PageCta
        title="Empecemos por entender el contexto."
        description="El primer paso es una conversación de relevamiento para ordenar objetivos, restricciones y prioridades."
      />
    </>
  );
}
