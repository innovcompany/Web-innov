import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  contact,
  getContactLocation,
  mailtoHref,
  phoneHref,
  whatsappHref,
} from "@/content/site";
import type { Locale } from "@/lib/i18n";

const copy = {
  es: {
    eyebrow: "Contacto",
    titleLead: "Hablemos de tu ",
    titleAccent: "proyecto.",
    description:
      "Contanos qué necesitás. Si el proyecto encaja con lo que hacemos, te proponemos un próximo paso concreto.",
    whatsappValue: "Escribinos directo",
    phoneLabel: "Teléfono",
    baseLabel: "Base",
    noChannels:
      "Los canales directos no están configurados. Podés dejar tu consulta con el formulario.",
    noWhatsapp:
      "WhatsApp no está disponible. Podés escribirnos por email o dejar tu consulta con el formulario.",
    noEmail:
      "El email no está disponible. Podés escribirnos por WhatsApp o dejar tu consulta con el formulario.",
    next: "Qué pasa después",
    steps: [
      "Recibimos tu consulta y le asignamos un número de referencia.",
      "La revisamos y te respondemos al email que indicaste.",
      "Si hay match, coordinamos una conversación para definir el alcance.",
    ],
  },
  en: {
    eyebrow: "Contact",
    titleLead: "Let's talk about your ",
    titleAccent: "project.",
    description:
      "Tell us what you need. If the project fits what we do, we propose a concrete next step.",
    whatsappValue: "Message us directly",
    phoneLabel: "Phone",
    baseLabel: "Base",
    noChannels:
      "Direct channels are not configured. You can leave your inquiry using the form.",
    noWhatsapp:
      "WhatsApp is not available. You can email us or leave your inquiry using the form.",
    noEmail:
      "Email is not available. You can message us on WhatsApp or leave your inquiry using the form.",
    next: "What happens next",
    steps: [
      "We receive your inquiry and assign it a reference number.",
      "We review it and reply to the email you provided.",
      "If there is a match, we set up a conversation to define scope.",
    ],
  },
  pt: {
    eyebrow: "Contato",
    titleLead: "Vamos conversar sobre seu ",
    titleAccent: "projeto.",
    description:
      "Conte-nos do que você precisa. Se o projeto estiver alinhado ao nosso trabalho, proporemos um próximo passo concreto.",
    whatsappValue: "Fale conosco diretamente",
    phoneLabel: "Telefone",
    baseLabel: "Base",
    noChannels:
      "Os canais diretos não estão configurados. Você pode enviar sua consulta pelo formulário.",
    noWhatsapp:
      "O WhatsApp não está disponível. Você pode enviar um e-mail ou usar o formulário.",
    noEmail:
      "O e-mail não está disponível. Você pode falar conosco pelo WhatsApp ou usar o formulário.",
    next: "O que acontece depois",
    steps: [
      "Recebemos sua consulta e atribuímos um número de referência.",
      "Analisamos a mensagem e respondemos ao e-mail informado.",
      "Se houver compatibilidade, agendamos uma conversa para definir o escopo.",
    ],
  },
} as const;

type ContactProps = {
  initialService?: string;
  locale?: Locale;
};

export function Contact({ initialService, locale = "es" }: ContactProps) {
  const t = copy[locale];
  const whatsapp = whatsappHref(locale);
  const email = mailtoHref("Consulta desde innov.company", locale);
  const phone = phoneHref();
  const hasEmail = Boolean(email);
  const hasWhatsapp = Boolean(whatsapp);
  const hasPhone = Boolean(phone);

  return (
    <section id="contacto" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent),transparent_62%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fine opacity-[0.14] [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="scan-beam" />
      </div>

      <div className="shell relative">
        <Reveal immediate>
          <SectionHeading
            as="h1"
            eyebrow={t.eyebrow}
            title={
              <>
                {t.titleLead}
                <span className="text-gradient">{t.titleAccent}</span>
              </>
            }
            description={t.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="mt-9 flex flex-col gap-3">
                {email ? (
                  <a
                    href={email}
                    className="group tech-corners relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                      <span className="flex flex-col">
                        <span className="font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                          Email
                        </span>
                        <span className="text-sm text-paper">{contact.email}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-yellow"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}

                {whatsapp ? (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group tech-corners relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                      <span className="flex flex-col">
                        <span className="font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                          WhatsApp
                        </span>
                        <span className="text-sm text-paper">{t.whatsappValue}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-yellow"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}

                {phone ? (
                  <a
                    href={phone}
                    className="group tech-corners relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
                  >
                    <span className="flex items-center gap-3">
                      <Phone
                        className="h-4 w-4 text-brand-yellow"
                        aria-hidden="true"
                      />
                      <span className="flex flex-col">
                        <span className="font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                          {t.phoneLabel}
                        </span>
                        <span className="text-sm text-paper">
                          {contact.phone}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-yellow"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}

                <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5">
                  <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                      {t.baseLabel}
                    </span>
                    <span className="text-sm text-paper">
                      {getContactLocation(locale)}
                    </span>
                  </span>
                </div>

                {!hasEmail && !hasWhatsapp && !hasPhone ? (
                  <p className="rounded-xl border border-dashed border-line px-4 py-3 text-xs leading-relaxed text-dim">
                    {t.noChannels}
                  </p>
                ) : null}
                {hasEmail && !hasWhatsapp && hasPhone ? (
                  <p className="rounded-xl border border-dashed border-line px-4 py-3 text-xs leading-relaxed text-dim">
                    {t.noWhatsapp}
                  </p>
                ) : null}
                {!hasEmail && hasWhatsapp && hasPhone ? (
                  <p className="rounded-xl border border-dashed border-line px-4 py-3 text-xs leading-relaxed text-dim">
                    {t.noEmail}
                  </p>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10">
                <p className="mono-label">{t.next}</p>
                <ol className="mt-5 flex flex-col gap-4">
                  {t.steps.map((paso, index) => (
                    <li key={paso} className="flex gap-3 text-[0.8275rem] leading-relaxed text-muted">
                      <span className="mt-0.5 font-mono text-[10px] text-brand-orange">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {paso}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <ContactForm
                key={`${locale}-${initialService ?? "sin-servicio"}`}
                initialService={initialService}
                locale={locale}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
