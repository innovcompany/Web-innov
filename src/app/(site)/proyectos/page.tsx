import type { Metadata } from "next";

import { PageHero } from "@/components/pages/page-hero";
import { PageCta } from "@/components/pages/page-cta";
import { Projects } from "@/components/sections/projects";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Demostraciones propias del Laboratorio INNOV: sistemas de gestión, automatizaciones y experiencias web.",
  alternates: { canonical: "/proyectos" },
};

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        eyebrow="Laboratorio INNOV"
        title="Proyectos que muestran cómo pensamos y construimos."
        description="Exploramos interfaces, procesos y arquitecturas mediante demostraciones internas. Las piezas están identificadas como demos y no representan clientes reales."
      />
      <Projects />
      <PageCta
        title="¿Querés adaptar una idea a tu operación?"
        description="Podemos conversar sobre el problema, las restricciones y el alcance posible sin presentar una demo como un caso comercial."
      />
    </>
  );
}
