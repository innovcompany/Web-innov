import type { Metadata } from "next";

import { PageHero } from "@/components/pages/page-hero";
import { PageCta } from "@/components/pages/page-cta";
import { ServicesOverview } from "@/components/pages/services-overview";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Capacidades de ingeniería de software a medida: desarrollo web, sistemas, automatizaciones, integraciones, soporte y consultoría, con el stack que cada proyecto necesite.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Capacidades"
        title="Tecnología aplicada a problemas concretos."
        description="Estas son algunas formas en las que suele expresarse nuestro trabajo. Si tu desafío no encaja en ninguna, también podemos resolverlo: el alcance y el stack se definen según tu contexto."
      />
      <ServicesOverview />
      <PageCta
        title="¿Tu proyecto no encaja en una categoría?"
        description="No hace falta que elijas un servicio. Contanos el problema y te proponemos el camino técnico que mejor se adapte."
      />
    </>
  );
}
