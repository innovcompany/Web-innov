import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { FlowDemo } from "@/components/sections/flow-demo";
import { HomeProjects } from "@/components/sections/home-projects";
import { HomeTrust } from "@/components/sections/home-trust";
import { TechStrip } from "@/components/sections/tech-strip";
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
      <FlowDemo locale="es" />
      <HomeProjects locale="es" />
      <TechStrip locale="es" />
      <HomeTrust locale="es" />
      <PageCta
        locale="es"
        title="Contanos qué necesitás resolver."
        description="Escribinos y te proponemos un próximo paso concreto."
      />
    </>
  );
}
