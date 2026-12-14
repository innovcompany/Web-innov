import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { HomeApproach } from "@/components/sections/home-approach";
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
      <HomeApproach locale="pt" />
      <PageCta
        locale="pt"
        title="Vamos transformar sua necessidade em uma solução."
        description="Conte-nos o que precisa melhorar. Começamos entendendo o problema e propomos um próximo passo concreto."
      />
    </>
  );
}
