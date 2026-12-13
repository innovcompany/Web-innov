import type { Metadata } from "next";

import { LegalPage } from "@/components/pages/legal-page";
import { termsLegal } from "@/content/legal";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Términos de uso",
  description:
    "Condiciones de uso del sitio de INNOV.company, alcance de la información publicada y propiedad intelectual.",
  alternates: languageAlternates("es", "/terminos"),
};

export default function TerminosPage() {
  return <LegalPage document={termsLegal.es} locale="es" accent="red" />;
}
