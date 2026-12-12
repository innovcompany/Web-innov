import type { Metadata } from "next";

import { About } from "@/components/sections/about";
import { Careers } from "@/components/sections/careers";
import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <PageCta
        title="¿Qué problema tecnológico necesitás resolver?"
        description="Contanos el contexto actual y el resultado que buscás. Podemos ayudarte a ordenar el alcance y definir el próximo paso."
      />
      <Careers />
    </>
  );
}
