import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { HomeApproach } from "@/components/sections/home-approach";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeApproach />
      <PageCta
        title="Contanos qué necesitás resolver."
        description="No hace falta que tengas el alcance cerrado. Empezamos por entender el problema y te proponemos un próximo paso concreto."
      />
    </>
  );
}
