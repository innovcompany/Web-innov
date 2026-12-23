import { CircleDollarSign, Euro, MessageCircle, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/pages/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { contact } from "@/content/site";
import type { Locale } from "@/lib/i18n";

type Currency = "USD" | "EUR";

type PaymentCopy = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  stepsEyebrow: string;
  stepsTitle: string;
  steps: ReadonlyArray<{ title: string; text: string }>;
  currencies: Record<Currency, { name: string; button: string; message: string }>;
  guidanceTitle: string;
  guidance: readonly string[];
  securityNote: string;
};

const copy = {
  es: {
    eyebrow: "Pagos",
    title: "Te enviamos el link de pago por WhatsApp.",
    description:
      "Cuando hay un pago para realizar, generamos un link y te lo mandamos por WhatsApp. Podés pagar en dólares o en euros.",
    ctaLabel: "Pedir mi link de pago",
    stepsEyebrow: "Cómo se paga",
    stepsTitle: "Tres pasos",
    steps: [
      { title: "Acordamos el importe", text: "Confirmamos con vos el monto y la moneda." },
      { title: "Recibís el link", text: "Generamos el pago y te enviamos el link por WhatsApp." },
      { title: "Pagás y guardás el comprobante", text: "Completás el pago desde el link y conservás el comprobante." },
    ],
    currencies: {
      USD: { name: "Dólares estadounidenses", button: "Pedir link en USD", message: "Hola INNOV, quiero recibir el link para realizar un pago en USD." },
      EUR: { name: "Euros", button: "Pedir link en EUR", message: "Hola INNOV, quiero recibir el link para realizar un pago en EUR." },
    },
    guidanceTitle: "Antes de pagar",
    guidance: [
      "Verificá que el link te llegue desde nuestro número de WhatsApp.",
      "Revisá la moneda, el importe y el destinatario antes de confirmar.",
      "Este sitio no procesa pagos ni confirma su recepción. Conservá el comprobante.",
    ],
    securityNote:
      "No autorices pagos recurrentes salvo que INNOV los haya acordado expresamente. Este sitio no solicita ni almacena tus datos de pago.",
  },
  en: {
    eyebrow: "Payments",
    title: "We send you the payment link on WhatsApp.",
    description:
      "When there is a payment to make, we generate a link and send it to you on WhatsApp. You can pay in US dollars or euros.",
    ctaLabel: "Request my payment link",
    stepsEyebrow: "How to pay",
    stepsTitle: "Three steps",
    steps: [
      { title: "We agree on the amount", text: "We confirm the amount and currency with you." },
      { title: "You receive the link", text: "We generate the payment and send you the link on WhatsApp." },
      { title: "Pay and keep the receipt", text: "Complete the payment from the link and keep your receipt." },
    ],
    currencies: {
      USD: { name: "US dollars", button: "Request USD link", message: "Hi INNOV, I'd like to receive the link to make a payment in USD." },
      EUR: { name: "Euros", button: "Request EUR link", message: "Hi INNOV, I'd like to receive the link to make a payment in EUR." },
    },
    guidanceTitle: "Before paying",
    guidance: [
      "Check that the link comes from our WhatsApp number.",
      "Review the currency, amount and recipient before confirming.",
      "This website does not process payments or confirm receipt. Keep your receipt.",
    ],
    securityNote:
      "Only authorize recurring payments if INNOV has explicitly agreed to them. This website does not request or store your payment details.",
  },
  pt: {
    eyebrow: "Pagamentos",
    title: "Enviamos o link de pagamento pelo WhatsApp.",
    description:
      "Quando há um pagamento a fazer, geramos um link e enviamos pelo WhatsApp. Você pode pagar em dólares ou euros.",
    ctaLabel: "Pedir meu link de pagamento",
    stepsEyebrow: "Como pagar",
    stepsTitle: "Três passos",
    steps: [
      { title: "Combinamos o valor", text: "Confirmamos com você o valor e a moeda." },
      { title: "Você recebe o link", text: "Geramos o pagamento e enviamos o link pelo WhatsApp." },
      { title: "Pague e guarde o comprovante", text: "Conclua o pagamento pelo link e guarde o comprovante." },
    ],
    currencies: {
      USD: { name: "Dólares americanos", button: "Pedir link em USD", message: "Olá, INNOV! Quero receber o link para fazer um pagamento em USD." },
      EUR: { name: "Euros", button: "Pedir link em EUR", message: "Olá, INNOV! Quero receber o link para fazer um pagamento em EUR." },
    },
    guidanceTitle: "Antes de pagar",
    guidance: [
      "Confira se o link chegou pelo nosso número de WhatsApp.",
      "Revise a moeda, o valor e o destinatário antes de confirmar.",
      "Este site não processa pagamentos nem confirma o recebimento. Guarde o comprovante.",
    ],
    securityNote:
      "Não autorize pagamentos recorrentes, a menos que tenham sido acordados expressamente com a INNOV. Este site não solicita nem armazena seus dados de pagamento.",
  },
} as const satisfies Record<Locale, PaymentCopy>;

const currencies = [
  { currency: "USD", icon: CircleDollarSign },
  { currency: "EUR", icon: Euro },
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

      <section id="payment-options" className="shell scroll-mt-24 py-16 sm:py-20">
        <Reveal variant="fade">
          <p className="mono-label">{content.stepsEyebrow}</p>
          <h2 className="mt-4 font-display text-2xl font-medium text-paper sm:text-3xl">
            {content.stepsTitle}
          </h2>
        </Reveal>

        <ol className="mt-9 grid gap-5 lg:grid-cols-3">
          {content.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal variant="up" delay={index * 90} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white/[0.025] p-6 transition-colors hover:border-line-strong sm:p-8">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand font-mono text-sm font-semibold text-ink">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-medium text-paper">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {contact.whatsapp ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {currencies.map(({ currency, icon: Icon }) => {
              const item = content.currencies[currency];
              return (
                <article key={currency} className="flex flex-col items-start gap-5 rounded-3xl border border-line bg-white/[0.025] p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <Icon className="h-6 w-6 text-brand-orange" aria-hidden="true" />
                    <h3 className="font-display text-xl font-medium text-paper">{item.name}</h3>
                  </div>
                  <a
                    href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(item.message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-brand px-5 py-3.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {item.button}
                  </a>
                </article>
              );
            })}
          </div>
        ) : null}

        <Reveal variant="up" delay={100}>
          <aside className="mt-6 rounded-3xl border border-line bg-white/[0.025] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
              <h2 className="font-display text-lg font-medium text-paper">{content.guidanceTitle}</h2>
            </div>
            <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-muted md:grid-cols-3">
              {content.guidance.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" aria-hidden="true" />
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
