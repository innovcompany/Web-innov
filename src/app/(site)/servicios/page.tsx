import type { Metadata } from "next";

import { PageHero } from "@/components/pages/page-hero";
import { PageCta } from "@/components/pages/page-cta";
import { ServicesOverview } from "@/components/pages/services-overview";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Desarrollo web, sistemas a medida, automatizaciones, integraciones, Open Source, soporte y consultoría tecnológica.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Tecnología aplicada a problemas concretos."
        description="Cada solución empieza por entender la operación. Después elegimos el alcance, las herramientas y la arquitectura que mejor responden al contexto."
      />
      <ServicesOverview />
      <PageCta
        title="No sabés cuál servicio necesitás?"
        description="La consultoría tecnológica puede ayudar a ordenar el problema, priorizar necesidades y definir una hoja de ruta."
      />
    </>
  );
}
