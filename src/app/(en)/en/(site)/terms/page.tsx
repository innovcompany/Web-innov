import type { Metadata } from "next";

import { LegalPage } from "@/components/pages/legal-page";
import { termsLegal } from "@/content/legal";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "Terms of use for the INNOV.company site, scope of published information and intellectual property.",
  alternates: languageAlternates("en", "/terminos"),
};

export default function TermsPageEn() {
  return <LegalPage document={termsLegal.en} locale="en" accent="red" />;
}
