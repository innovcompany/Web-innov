import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { HomeApproach } from "@/components/sections/home-approach";
import { HomeProjects } from "@/components/sections/home-projects";
import { HomeTrust } from "@/components/sections/home-trust";
import { HomeVideo } from "@/components/sections/home-video";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  alternates: languageAlternates("es", "/"),
};

export default function HomePage() {
  return (
    <>
      <Hero locale="es" />
      <HomeVideo />
      <HomeProjects locale="es" />
      <HomeApproach locale="es" />
      <HomeTrust locale="es" />
      <PageCta
        locale="es"
        title="Contanos qué necesitás resolver."
        description="No hace falta que tengas el alcance cerrado. Empezamos por entender el problema y te proponemos un próximo paso concreto."
      />
    </>
  );
}
