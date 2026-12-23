import type { Metadata } from "next";

import { PageCta } from "@/components/pages/page-cta";
import { Hero } from "@/components/sections/hero";
import { HomeApproach } from "@/components/sections/home-approach";
import { HomeProjects } from "@/components/sections/home-projects";
import { HomeTrust } from "@/components/sections/home-trust";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  alternates: languageAlternates("en", "/"),
};

export default function HomePageEn() {
  return (
    <>
      <Hero locale="en" />
      <HomeProjects locale="en" />
      <HomeApproach locale="en" />
      <HomeTrust locale="en" />
      <PageCta
        locale="en"
        title="Tell us what you need to solve."
        description="You don't need a closed scope. We start by understanding the problem and propose a concrete next step."
      />
    </>
  );
}
