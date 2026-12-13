import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Process } from "@/components/sections/process";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "Discover INNOV.company's process of analysis, planning, development, implementation and support.",
  alternates: languageAlternates("en", "/metodologia"),
};

export default function MethodologyPageEn() {
  return (
    <>
      <PageHero
        locale="en"
        eyebrow="Methodology"
        title="A business need becomes a concrete solution."
        description="We work in five clear stages to reduce uncertainty, validate decisions and keep the project status visible."
      />
      <Process locale="en" />
      <PageCta
        locale="en"
        title="Let's start by understanding the context."
        description="The first step is a discovery conversation to organize goals, constraints and priorities."
      />
    </>
  );
}
