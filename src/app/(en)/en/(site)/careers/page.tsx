import type { Metadata } from "next";

import { CareersPage } from "@/components/pages/careers-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open roles at INNOV.company. Discover the profiles we are looking for and apply to join the team.",
  alternates: languageAlternates("en", "/trabaja-con-nosotros"),
};

export default function CareersPageEn() {
  return <CareersPage locale="en" />;
}
