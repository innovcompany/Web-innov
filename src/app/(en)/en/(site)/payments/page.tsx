import type { Metadata } from "next";

import { PaymentsPage } from "@/components/pages/payments-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Payments",
  description:
    "Pay INNOV in US dollars (USD) or euros (EUR) through Payoneer. Enter the amount and verify the currency before confirming.",
  alternates: languageAlternates("en", "/pagos"),
};

export default function PaymentsPageEn() {
  return <PaymentsPage locale="en" />;
}
