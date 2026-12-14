import Image from "next/image";
import { ArrowUpRight, CircleDollarSign, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/pages/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { payoneerPaymentLinks } from "@/content/site";
import type { Locale } from "@/lib/i18n";

type Currency = "USD" | "EUR";

type CurrencyCopy = {
  name: string;
  description: string;
  pay: string;
  qrAlt: string;
};

type PaymentCopy = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  optionsEyebrow: string;
  optionsTitle: string;
  optionsDescription: string;
  flexibleAmount: string;
  currencies: Record<Currency, CurrencyCopy>;
  qrCaption: string;
  amountNote: string;
  guidanceTitle: string;
  guidance: readonly string[];
  securityNote: string;
};

const copy = {
  es: {
    eyebrow: "Pagos",
    title: "Pagá en USD o EUR, de forma simple.",
    description:
      "Elegí la moneda e ingresá en Payoneer el importe que vas a abonar. La operación se completa fuera de este sitio.",
    ctaLabel: "Ver opciones de pago",
    optionsEyebrow: "Pago en dos monedas",
    optionsTitle: "Seleccioná la moneda del pago",
    optionsDescription:
      "Usá el enlace o escaneá el código QR correspondiente. El importe lo ingresás vos en Payoneer.",
    flexibleAmount: "Importe variable",
    currencies: {
      USD: {
        name: "Dólares estadounidenses",
        description:
          "Ingresá el importe acordado en dólares estadounidenses al abrir el pago en Payoneer.",
        pay: "Continuar con USD",
        qrAlt: "Código QR de Payoneer para pagos en dólares estadounidenses",
      },
      EUR: {
        name: "Euros",
        description:
          "Ingresá el importe acordado en euros al abrir el pago en Payoneer.",
        pay: "Continuar con EUR",
        qrAlt: "Código QR de Payoneer para pagos en euros",
      },
    },
    qrCaption: "Escaneá para abrir el pago en Payoneer",
    amountNote: "Ingresá el importe en la moneda indicada.",
    guidanceTitle: "Antes de confirmar",
    guidance: [
      "Acordá con INNOV el importe que vas a abonar.",
      "Verificá la moneda, el importe y los datos del destinatario en Payoneer antes de confirmar.",
      "El sitio no procesa pagos ni confirma automáticamente su recepción. Conservá el comprobante.",
    ],
    securityNote:
      "No autorices pagos recurrentes salvo que INNOV los haya acordado expresamente. Este sitio no solicita ni almacena tus datos de pago.",
  },
  en: {
    eyebrow: "Payments",
    title: "Pay in USD or EUR, with ease.",
    description:
      "Choose a currency and enter the amount you want to pay on Payoneer. The transaction takes place outside this website.",
    ctaLabel: "View payment options",
    optionsEyebrow: "Two currencies",
    optionsTitle: "Select your payment currency",
    optionsDescription:
      "Use the link or scan the matching QR code. You enter the amount directly on Payoneer.",
    flexibleAmount: "Flexible amount",
    currencies: {
      USD: {
        name: "US dollars",
        description:
          "Enter the agreed amount in US dollars when opening the payment on Payoneer.",
        pay: "Continue with USD",
        qrAlt: "Payoneer QR code for payments in US dollars",
      },
      EUR: {
        name: "Euros",
        description:
          "Enter the agreed amount in euros when opening the payment on Payoneer.",
        pay: "Continue with EUR",
        qrAlt: "Payoneer QR code for payments in euros",
      },
    },
    qrCaption: "Scan to open the payment on Payoneer",
    amountNote: "Enter the amount in the currency shown.",
    guidanceTitle: "Before confirming",
    guidance: [
      "Agree on the amount with INNOV before paying.",
      "Check the currency, amount, and recipient details on Payoneer before confirming.",
      "This website does not process payments or automatically confirm receipt. Keep your receipt.",
    ],
    securityNote:
      "Only authorize recurring payments if INNOV has explicitly agreed to them. This website does not request or store your payment details.",
  },
  pt: {
    eyebrow: "Pagamentos",
    title: "Pague em USD ou EUR com simplicidade.",
    description:
      "Escolha a moeda e informe na Payoneer o valor que deseja pagar. A transação é concluída fora deste site.",
    ctaLabel: "Ver opções de pagamento",
    optionsEyebrow: "Pagamento em duas moedas",
    optionsTitle: "Selecione a moeda do pagamento",
    optionsDescription:
      "Use o link ou escaneie o QR correspondente. Você informa o valor diretamente na Payoneer.",
    flexibleAmount: "Valor flexível",
    currencies: {
      USD: {
        name: "Dólares americanos",
        description:
          "Informe o valor acordado em dólares americanos ao abrir o pagamento na Payoneer.",
        pay: "Continuar com USD",
        qrAlt: "Código QR da Payoneer para pagamentos em dólares americanos",
      },
      EUR: {
        name: "Euros",
        description:
          "Informe o valor acordado em euros ao abrir o pagamento na Payoneer.",
        pay: "Continuar com EUR",
        qrAlt: "Código QR da Payoneer para pagamentos em euros",
      },
    },
    qrCaption: "Escaneie para abrir o pagamento na Payoneer",
    amountNote: "Informe o valor na moeda indicada.",
    guidanceTitle: "Antes de confirmar",
    guidance: [
      "Combine com a INNOV o valor que será pago.",
      "Confira a moeda, o valor e os dados do destinatário na Payoneer antes de confirmar.",
      "Este site não processa pagamentos nem confirma automaticamente o recebimento. Guarde o comprovante.",
    ],
    securityNote:
      "Não autorize pagamentos recorrentes, a menos que tenham sido acordados expressamente com a INNOV. Este site não solicita nem armazena seus dados de pagamento.",
  },
} as const satisfies Record<Locale, PaymentCopy>;

const paymentOptions = [
  {
    currency: "USD",
    href: payoneerPaymentLinks.usd,
    qrSrc: "/images/payments/payoneer-usd.jpg",
  },
  {
    currency: "EUR",
    href: payoneerPaymentLinks.eur,
    qrSrc: "/images/payments/payoneer-eur.jpg",
  },
] as const;

export function PaymentsPage({ locale }: { locale: Locale }) {
  const content = copy[locale];

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        cta={content.ctaLabel}
        ctaHref="#payment-options"
      />

      <section
        id="payment-options"
        className="shell scroll-mt-24 py-16 sm:py-20"
      >
        <Reveal variant="fade">
          <div className="max-w-2xl">
            <p className="mono-label">{content.optionsEyebrow}</p>
            <h2 className="mt-4 font-display text-2xl font-medium text-paper sm:text-3xl">
              {content.optionsTitle}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {content.optionsDescription}
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {paymentOptions.map((option, index) => {
            const currencyCopy = content.currencies[option.currency];

            return (
              <Reveal
                key={option.currency}
                variant="up"
                delay={index * 100}
              >
                <article className="h-full rounded-3xl border border-line bg-white/[0.025] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-brand-yellow">
                      {option.currency}
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                      <CircleDollarSign
                        className="h-4 w-4 text-brand-orange"
                        aria-hidden="true"
                      />
                      {content.flexibleAmount}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-medium text-paper sm:text-2xl">
                    {currencyCopy.name}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                    {currencyCopy.description}
                  </p>

                  <div className="mt-7 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="sm:max-w-[15rem]">
                      <a
                        href={option.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-5 py-3.5 text-sm font-semibold text-ink transition-[transform,filter,box-shadow] duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_18px_45px_-18px_rgba(229,139,53,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
                      >
                        {currencyCopy.pay}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                      <p className="mt-3 text-xs leading-relaxed text-dim">
                        {content.amountNote}
                      </p>
                    </div>

                    <figure className="flex shrink-0 flex-col items-center gap-3">
                      <div className="rounded-2xl bg-white p-2.5 shadow-[0_12px_36px_-18px_rgba(255,255,255,0.5)]">
                        <Image
                          src={option.qrSrc}
                          alt={currencyCopy.qrAlt}
                          width={256}
                          height={256}
                          unoptimized
                          className="h-40 w-40"
                        />
                      </div>
                      <figcaption className="text-center text-xs text-muted">
                        {content.qrCaption}
                      </figcaption>
                    </figure>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="up" delay={100}>
          <aside className="mt-6 rounded-3xl border border-line bg-white/[0.025] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-brand-yellow"
                aria-hidden="true"
              />
              <h2 className="font-display text-lg font-medium text-paper">
                {content.guidanceTitle}
              </h2>
            </div>
            <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-muted md:grid-cols-3">
              {content.guidance.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-dim">
              {content.securityNote}
            </p>
          </aside>
        </Reveal>
      </section>
    </>
  );
}
