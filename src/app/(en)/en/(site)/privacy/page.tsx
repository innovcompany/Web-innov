import type { Metadata } from "next";

import { LegalPage } from "@/components/pages/legal-page";
import { privacyLegal } from "@/content/legal";
import { PRIVACY_POLICY_VERSION } from "@/lib/consultas/consentimiento";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How INNOV.company collects, uses and protects the data we receive through this site.",
  alternates: languageAlternates("en", "/privacidad"),
};

export default function PrivacyPageEn() {
  return (
    <LegalPage
      document={privacyLegal.en}
      locale="en"
      version={PRIVACY_POLICY_VERSION}
    />
  );
}
