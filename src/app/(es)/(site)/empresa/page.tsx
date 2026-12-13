import type { Metadata } from "next";

import { AboutPage } from "@/components/pages/about-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Empresa",
  description:
    "Conocé la identidad, misión, visión y forma de trabajo de INNOV.company: ingeniería de software a medida, tecnología actual y soporte técnico continuo.",
  alternates: languageAlternates("es", "/empresa"),
};

export default function EmpresaPage() {
  return <AboutPage locale="es" />;
}
