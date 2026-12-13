import type { Metadata } from "next";

import { PaymentsPage } from "@/components/pages/payments-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Pagos",
  description:
    "Pagá a INNOV a través de Mercado Pago. Revisá el titular, el importe y el concepto acordado antes de confirmar.",
  alternates: languageAlternates("es", "/pagos"),
};

export default function PagosPage() {
  return <PaymentsPage locale="es" />;
}
