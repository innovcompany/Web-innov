import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Process } from "@/components/sections/process";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Metodología",
  description:
    "Conocé el proceso de análisis, planificación, desarrollo, implementación y soporte de INNOV.company.",
  alternates: languageAlternates("es", "/metodologia"),
};

export default function MetodologiaPage() {
  return (
    <>
      <PageHero
        locale="es"
        eyebrow="Metodología"
        title="Una necesidad empresarial se convierte en una solución concreta."
        description="Trabajamos con cinco etapas claras para reducir incertidumbre, validar decisiones y mantener visible el estado del proyecto."
      />
      <Process locale="es" />
      <PageCta
        locale="es"
        title="Empecemos por entender el contexto."
        description="El primer paso es una conversación de relevamiento para ordenar objetivos, restricciones y prioridades."
      />
    </>
  );
}
