import { ArrowRight, Check, CircleHelp } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { PageCta } from "@/components/pages/page-cta";
import { ButtonLink } from "@/components/ui/button";
import { serviceDetails } from "@/content/service-details";
import { type Servicio } from "@/content/servicios";

type ServiceDetailProps = {
  service: Servicio;
};

export function ServiceDetail({ service }: ServiceDetailProps) {
  const detail = serviceDetails[service.id];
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
          <nav aria-label="Ruta de navegación">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-dim uppercase">
              <li>
                <Link href="/" className="transition-colors hover:text-paper">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/servicios" className="transition-colors hover:text-paper">
                  Servicios
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/70">
                {service.title}
              </li>
            </ol>
          </nav>

          <Reveal variant="fade">
            <p className="mono-label mt-8">Servicio {service.index} / 07</p>
          </Reveal>

          <ScrollDrift className="mt-6" from={14} to={-10}>
            <TextReveal
              as="h1"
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
              href={`/contacto?servicio=${encodeURIComponent(service.id)}`}
            >
              Consultar por este servicio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="mono-label">Problemas que resolvemos</p>
            <TextReveal
              as="h2"
              text="Cuando la operación necesita una respuesta concreta."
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
              <p className="mono-label">Beneficios</p>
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
            <p className="mono-label">Soluciones incluidas</p>
          </Reveal>
          <TextReveal
            as="h2"
            text="Alcance adaptable al contexto del proyecto."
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
            <p className="mono-label">Alcance y entregables</p>
            <TextReveal
              as="h2"
              text="Qué puede formar parte del trabajo."
              className="mt-5 text-3xl font-semibold tracking-[-0.035em]"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              El alcance exacto se acuerda después del relevamiento. No se incluyen
              tiempos, garantías ni resultados que no hayan sido definidos.
            </p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <Reveal variant="up" delay={80}>
              <div className="tech-corners relative h-full overflow-hidden rounded-xl border border-line p-5">
                <h3 className="text-sm font-semibold">Alcance posible</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {detail.scope.map((item) => (
                    <li key={item} className="text-xs leading-relaxed text-muted">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal variant="up" delay={160}>
              <div className="tech-corners relative h-full overflow-hidden rounded-xl border border-line p-5">
                <h3 className="text-sm font-semibold">Entregables posibles</h3>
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
            <p className="mono-label">Proceso de trabajo</p>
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
              text="Preguntas frecuentes"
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

      <PageCta
        title="¿Este servicio se ajusta a lo que necesitás?"
        description="Contanos el contexto actual, la necesidad y las restricciones. Después del relevamiento podremos definir un alcance concreto."
      />
    </>
  );
}
