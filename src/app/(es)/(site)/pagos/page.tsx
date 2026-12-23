import type { Metadata } from "next";

import { PaymentsPage } from "@/components/pages/payments-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Pagos",
  description:
    "Te enviamos el link de pago por WhatsApp. Pagá a INNOV en dólares estadounidenses (USD) o euros (EUR).",
  alternates: languageAlternates("es", "/pagos"),
};

export default function PagosPage() {
  return <PaymentsPage locale="es" />;
}
