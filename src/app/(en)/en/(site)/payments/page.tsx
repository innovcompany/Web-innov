import type { Metadata } from "next";

import { PaymentsPage } from "@/components/pages/payments-page";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Payments",
  description:
    "We send you the payment link on WhatsApp. Pay INNOV in US dollars (USD) or euros (EUR).",
  alternates: languageAlternates("en", "/pagos"),
};

export default function PaymentsPageEn() {
  return <PaymentsPage locale="en" />;
}
