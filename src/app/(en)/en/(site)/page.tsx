import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { FlowDemo } from "@/components/sections/flow-demo";
import { HomeProjects } from "@/components/sections/home-projects";
import { HomeTrust } from "@/components/sections/home-trust";
import { TechStrip } from "@/components/sections/tech-strip";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  alternates: languageAlternates("en", "/"),
};

export default function HomePageEn() {
  return (
    <>
      <Hero locale="en" />
      <FlowDemo locale="en" />
      <HomeProjects locale="en" />
      <TechStrip locale="en" />
      <HomeTrust locale="en" />
      <PageCta
        locale="en"
        title="Tell us what you need to solve."
        description="Write to us and we'll propose a concrete next step."
      />
    </>
  );
}
