import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Projects } from "@/components/sections/projects";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Productos propios de INNOV y demos internas: sistemas de gestión, automatizaciones y plataformas web construidas con el mismo estándar que ofrecemos.",
  alternates: languageAlternates("es", "/proyectos"),
};

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        locale="es"
        eyebrow="Proyectos"
        title="Productos propios y demos que muestran cómo construimos."
        description="Desarrollamos nuestros propios productos y los usamos todos los días. También exploramos ideas en demos internas claramente identificadas. Los datos de clientes nunca se publican."
      />
      <Projects locale="es" />
      <PageCta
        locale="es"
        title="¿Querés algo similar para tu operación?"
        description="Contanos el problema, las restricciones y el alcance posible. Podemos mostrarte cómo lo resolveríamos sin exponer información de terceros."
      />
    </>
  );
}
