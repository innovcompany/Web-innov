import type { Metadata } from "next";

import { LegalPage } from "@/components/pages/legal-page";
import { privacyLegal } from "@/content/legal";
import { PRIVACY_POLICY_VERSION } from "@/lib/consultas/consentimiento";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo INNOV.company recopila, utiliza y protege los datos que recibimos a través de este sitio.",
  alternates: languageAlternates("es", "/privacidad"),
};

export default function PrivacidadPage() {
  return (
    <LegalPage
      document={privacyLegal.es}
      locale="es"
      version={PRIVACY_POLICY_VERSION}
    />
  );
}
