import { CircleCheck, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/pages/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { mercadoPagoPaymentUrl } from "@/content/site";
import type { Locale } from "@/lib/i18n";

const copy = {
  es: {
    eyebrow: "Pagos",
    title: "Pagá a INNOV con Mercado Pago.",
    description:
      "Usá el enlace de pago para abonar un importe previamente acordado. Antes de confirmar, revisá el titular, el monto y el concepto que muestra Mercado Pago.",
    pay: "Abrir Mercado Pago",
    checksTitle: "Antes de confirmar",
    checks: [
      "Acordá con INNOV el importe y el concepto del pago.",
      "Verificá que los datos del checkout coincidan con lo acordado. Si algo no coincide, no continúes y consultanos.",
      "Para soporte mensual, confirmá previamente el período y la frecuencia: este enlace no configura por sí solo un débito recurrente.",
    ],
    securityTitle: "El pago se procesa en Mercado Pago",
    security:
      "Este sitio no solicita ni almacena datos de tarjetas o credenciales de pago. La operación se completa en Mercado Pago y su estado no se confirma automáticamente en esta página.",
    securityNote:
      "El nombre que aparece como titular depende de la cuenta que gestiona el cobro.",
  },
  en: {
    eyebrow: "Payments",
    title: "Pay INNOV with Mercado Pago.",
    description:
      "Use the payment link for an amount agreed in advance. Before confirming, check the account holder, amount, and description shown by Mercado Pago.",
    pay: "Open Mercado Pago",
    checksTitle: "Before you confirm",
    checks: [
      "Agree on the amount and payment description with INNOV.",
      "Make sure the checkout details match what was agreed. If anything is different, stop and contact us.",
      "For monthly support, confirm the period and frequency first: this link does not set up recurring billing by itself.",
    ],
    securityTitle: "Payments are processed by Mercado Pago",
    security:
      "This website does not request or store card details or payment credentials. The transaction is completed on Mercado Pago, and its status is not automatically confirmed on this page.",
    securityNote:
      "The account holder shown at checkout depends on the account processing the payment.",
  },
} as const satisfies Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    pay: string;
    checksTitle: string;
    checks: readonly string[];
    securityTitle: string;
    security: string;
    securityNote: string;
  }
>;

export function PaymentsPage({ locale }: { locale: Locale }) {
  const content = copy[locale];

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        cta={content.pay}
        ctaHref={mercadoPagoPaymentUrl}
      />

      <section className="shell grid gap-5 py-16 sm:py-20 lg:grid-cols-2">
        <Reveal variant="up">
          <div className="h-full rounded-3xl border border-line bg-white/[0.025] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <CircleCheck
                className="h-5 w-5 text-brand-yellow"
                aria-hidden="true"
              />
              <h2 className="font-display text-xl font-medium text-paper">
                {content.checksTitle}
              </h2>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {content.checks.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-muted"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal variant="up" delay={100}>
          <div className="h-full rounded-3xl border border-line bg-white/[0.025] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <ShieldCheck
                className="h-5 w-5 text-brand-yellow"
                aria-hidden="true"
              />
              <h2 className="font-display text-xl font-medium text-paper">
                {content.securityTitle}
              </h2>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {content.security}
            </p>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-dim">
              {content.securityNote}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
