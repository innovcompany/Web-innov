import type { Metadata } from "next";

import { AboutPage } from "@/components/pages/about-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about INNOV.company's identity, mission, vision and way of working: custom software engineering, current technology and ongoing technical support.",
  alternates: languageAlternates("en", "/empresa"),
};

export default function AboutPageEn() {
  return <AboutPage locale="en" />;
}
