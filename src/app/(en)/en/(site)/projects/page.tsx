import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Projects } from "@/components/sections/projects";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "INNOV's own products and internal demos: management systems, automations and web platforms built with the same standard we offer.",
  alternates: languageAlternates("en", "/proyectos"),
};

export default function ProjectsPageEn() {
  return (
    <>
      <PageHero
        locale="en"
        eyebrow="Projects"
        title="Own products and demos that show how we build."
        description="We develop our own products and use them every day. We also explore ideas in clearly identified internal demos. Client data is never published."
      />
      <Projects locale="en" />
      <PageCta
        locale="en"
        title="Want something similar for your operation?"
        description="Tell us the problem, the constraints and the possible scope. We can show you how we would solve it without exposing third-party information."
      />
    </>
  );
}
