import type { Metadata } from "next";

import { PaymentsPage } from "@/components/pages/payments-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Payments",
  description:
    "Pay INNOV through Mercado Pago. Check the account holder, amount, and agreed description before confirming.",
  alternates: languageAlternates("en", "/pagos"),
};

export default function PaymentsPageEn() {
  return <PaymentsPage locale="en" />;
}
