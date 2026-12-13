import type { Metadata } from "next";

import { CareersPage } from "@/components/pages/careers-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Trabajá con nosotros",
  description:
    "Búsquedas abiertas en INNOV.company. Conocé los perfiles que estamos buscando y postulate para formar parte del equipo.",
  alternates: languageAlternates("es", "/trabaja-con-nosotros"),
};

export default function TrabajaConNosotrosPage() {
  return <CareersPage locale="es" />;
}
