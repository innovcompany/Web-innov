import { ArrowRight, Check, CircleHelp } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { PageCta } from "@/components/pages/page-cta";
import { ButtonLink } from "@/components/ui/button";
import { getServiceDetail } from "@/content/service-details";
import { servicioHref, type Servicio } from "@/content/servicios";
import { localeHref, type Locale } from "@/lib/i18n";

const copy = {
  es: {
    breadcrumbAria: "Ruta de navegación",
    home: "Inicio",
    services: "Servicios",
    service: (index: string) => `Servicio ${index} / 07`,
    consult: "Consultar por este servicio",
    problemsLabel: "Problemas que resolvemos",
    problemsTitle: "Cuando la operación necesita una respuesta concreta.",
    benefits: "Beneficios",
    includedLabel: "Soluciones incluidas",
    includedTitle: "Alcance adaptable al contexto del proyecto.",
    scopeLabel: "Alcance y entregables",
    scopeTitle: "Qué puede formar parte del trabajo.",
    scopeNote:
      "El alcance exacto se acuerda después del relevamiento. No se incluyen tiempos, garantías ni resultados que no hayan sido definidos.",
    possibleScope: "Alcance posible",
    possibleDeliverables: "Entregables posibles",
    processLabel: "Proceso de trabajo",
    faqTitle: "Preguntas frecuentes",
    ctaTitle: "¿Este servicio se ajusta a lo que necesitás?",
    ctaDesc:
      "Contanos el contexto actual, la necesidad y las restricciones. Después del relevamiento podremos definir un alcance concreto.",
  },
  en: {
    breadcrumbAria: "Breadcrumb",
    home: "Home",
    services: "Services",
    service: (index: string) => `Service ${index} / 07`,
    consult: "Ask about this service",
    problemsLabel: "Problems we solve",
    problemsTitle: "When the operation needs a concrete answer.",
    benefits: "Benefits",
    includedLabel: "Included solutions",
    includedTitle: "Scope that adapts to the project context.",
    scopeLabel: "Scope and deliverables",
    scopeTitle: "What may be part of the work.",
    scopeNote:
      "The exact scope is agreed after the assessment. No timelines, guarantees or results are included unless they have been defined.",
    possibleScope: "Possible scope",
    possibleDeliverables: "Possible deliverables",
    processLabel: "Work process",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Does this service fit what you need?",
    ctaDesc:
      "Tell us the current context, the need and the constraints. After the assessment we can define a concrete scope.",
  },
  pt: {
    breadcrumbAria: "Trilha de navegação",
    home: "Início",
    services: "Serviços",
    service: (index: string) => `Serviço ${index} / 07`,
    consult: "Consultar sobre este serviço",
    problemsLabel: "Problemas que resolvemos",
    problemsTitle: "Quando a operação precisa de uma resposta concreta.",
    benefits: "Benefícios",
    includedLabel: "Soluções incluídas",
    includedTitle: "Escopo adaptado ao contexto do projeto.",
    scopeLabel: "Escopo e entregas",
    scopeTitle: "O que pode fazer parte do trabalho.",
    scopeNote:
      "O escopo exato é definido após o levantamento. Prazos, garantias ou resultados só são incluídos quando acordados.",
    possibleScope: "Escopo possível",
    possibleDeliverables: "Entregas possíveis",
    processLabel: "Processo de trabalho",
    faqTitle: "Perguntas frequentes",
    ctaTitle: "Este serviço atende ao que você precisa?",
    ctaDesc:
      "Conte-nos o contexto atual, a necessidade e as restrições. Após o levantamento, poderemos definir um escopo concreto.",
  },
} as const;

type ServiceDetailProps = {
  service: Servicio;
  locale?: Locale;
};

export function ServiceDetail({ service, locale = "es" }: ServiceDetailProps) {
  const t = copy[locale];
  const detail = getServiceDetail(locale, service.id);
  if (!detail) return null;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-[0.16] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="scan-beam" />
        </div>
        <div className="shell relative">
          <nav aria-label={t.breadcrumbAria}>
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-dim uppercase">
              <li>
                <Link
                  href={localeHref(locale, "/")}
                  className="transition-colors hover:text-paper"
                >
                  {t.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={localeHref(locale, "/servicios")}
                  className="transition-colors hover:text-paper"
                >
                  {t.services}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/70">
                {service.title}
              </li>
            </ol>
          </nav>

          <Reveal variant="fade">
            <p className="mono-label mt-8">{t.service(service.index)}</p>
          </Reveal>

          <ScrollDrift className="mt-6" from={14} to={-10}>
            <TextReveal
              as="h1"
              priority
              text={service.title}
              className="max-w-4xl text-[clamp(2.7rem,7vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.052em]"
            />
          </ScrollDrift>

          <Reveal variant="up" delay={160}>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-brand-yellow/90 sm:text-2xl">
              {detail.hero}
            </p>
          </Reveal>
          <Reveal variant="fade" delay={260}>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {detail.description}
            </p>
          </Reveal>
          <Reveal variant="scale" delay={340} className="mt-8">
            <ButtonLink
              href={`${localeHref(locale, "/contacto")}?servicio=${encodeURIComponent(service.id)}`}
            >
              {t.consult}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="mono-label">{t.problemsLabel}</p>
            <TextReveal
              as="h2"
              text={t.problemsTitle}
              className="mt-5 text-3xl font-semibold tracking-[-0.035em]"
            />
            <ul className="mt-8 flex flex-col gap-4">
              {detail.problems.map((problem) => (
                <li key={problem} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-brand-red" />
                  {problem}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="right" delay={140} className="lg:col-span-5">
            <div className="tech-corners relative overflow-hidden rounded-2xl border border-line bg-white/[0.025] p-6">
              <p className="mono-label">{t.benefits}</p>
              <ul className="mt-5 flex flex-col gap-4">
                {detail.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm leading-relaxed text-white/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white/[0.015] py-20 sm:py-24">
        <div className="shell">
          <Reveal variant="fade">
            <p className="mono-label">{t.includedLabel}</p>
          </Reveal>
          <TextReveal
            as="h2"
            text={t.includedTitle}
            className="mt-5 max-w-3xl text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {detail.included.map((item, index) => (
              <Reveal key={item} delay={index * 60} className="h-full">
                <article className="tech-corners relative h-full overflow-hidden rounded-xl border border-line bg-black/30 p-5">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-brand-orange">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">{item}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-5">
            <p className="mono-label">{t.scopeLabel}</p>
            <TextReveal
              as="h2"
              text={t.scopeTitle}
              className="mt-5 text-3xl font-semibold tracking-[-0.035em]"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted">{t.scopeNote}</p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <Reveal variant="up" delay={80}>
              <div className="tech-corners relative h-full overflow-hidden rounded-xl border border-line p-5">
                <h3 className="text-sm font-semibold">{t.possibleScope}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {detail.scope.map((item) => (
                    <li key={item} className="text-xs leading-relaxed text-muted">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal variant="up" delay={160}>
              <div className="tech-corners relative h-full overflow-hidden rounded-xl border border-line p-5">
                <h3 className="text-sm font-semibold">{t.possibleDeliverables}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {detail.deliverables.map((item) => (
                    <li key={item} className="text-xs leading-relaxed text-muted">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line py-20 sm:py-24">
        <div className="shell">
          <Reveal variant="fade">
            <p className="mono-label">{t.processLabel}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {detail.process.map((step, index) => (
              <Reveal key={step} delay={index * 70}>
                <article className="border-t border-line pt-5">
                  <span className="font-mono text-[10px] text-brand-yellow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{step}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal variant="fade" delay={120}>
            <div className="mt-12 flex flex-wrap gap-2">
              {detail.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] text-dim"
                >
                  {technology}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-4">
            <CircleHelp className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
            <TextReveal
              as="h2"
              text={t.faqTitle}
              className="mt-5 text-3xl font-semibold tracking-[-0.035em]"
            />
          </Reveal>
          <div className="lg:col-span-8">
            {detail.faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 60}>
                <details className="group border-t border-line py-5">
                  <summary className="cursor-pointer list-none text-sm font-medium text-paper">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PageCta title={t.ctaTitle} description={t.ctaDesc} locale={locale} />
    </>
  );
}
