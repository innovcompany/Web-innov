import type { Metadata } from "next";

import { PaymentsPage } from "@/components/pages/payments-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Pagos",
  description:
    "Pagá a INNOV en dólares estadounidenses (USD) o euros (EUR) mediante Payoneer. Ingresá el importe y verificá la moneda antes de confirmar.",
  alternates: languageAlternates("es", "/pagos"),
};

export default function PagosPage() {
  return <PaymentsPage locale="es" />;
}
