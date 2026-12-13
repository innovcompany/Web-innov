import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { ServicesOverview } from "@/components/pages/services-overview";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software engineering capabilities: web development, systems, automation, integrations, support and consulting, with whatever stack each project needs.",
  alternates: languageAlternates("en", "/servicios"),
};

export default function ServicesPageEn() {
  return (
    <>
      <PageHero
        locale="en"
        eyebrow="Capabilities"
        title="Technology applied to concrete problems."
        description="These are some of the ways our work usually takes shape. If your challenge doesn't fit any of them, we can solve it too: scope and stack are defined by your context."
      />
      <ServicesOverview locale="en" />
      <PageCta
        locale="en"
        title="Your project doesn't fit a category?"
        description="You don't need to choose a service. Tell us the problem and we'll propose the technical path that fits best."
      />
    </>
  );
}
