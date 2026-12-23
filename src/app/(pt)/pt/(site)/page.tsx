import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { FlowDemo } from "@/components/sections/flow-demo";
import { HomeProjects } from "@/components/sections/home-projects";
import { HomeTrust } from "@/components/sections/home-trust";
import { TechStrip } from "@/components/sections/tech-strip";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Início",
  description:
    "A INNOV desenvolve software sob medida, moderniza sistemas e oferece suporte técnico contínuo para empresas.",
  alternates: languageAlternates("pt", "/"),
};

export default function PortugueseHomePage() {
  return (
    <>
      <Hero locale="pt" />
      <FlowDemo locale="pt" />
      <HomeProjects locale="pt" />
      <TechStrip locale="pt" />
      <HomeTrust locale="pt" />
      <PageCta
        locale="pt"
        title="Vamos transformar sua necessidade em uma solução."
        description="Escreva para nós e propomos um próximo passo concreto."
      />
    </>
  );
}
