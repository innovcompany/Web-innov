import { ArrowRight, Check, CircleHelp } from "lucide-react";
import Link from "next/link";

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

          <p className="mono-label mt-8">Servicio {service.index} / 07</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.7rem,7vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.052em]">
            {service.title}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-brand-yellow/90 sm:text-2xl">
            {detail.hero}
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {detail.description}
          </p>
          <ButtonLink
            href={`/contacto?servicio=${encodeURIComponent(service.id)}`}
            className="mt-8"
          >
            Consultar por este servicio
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="mono-label">Problemas que resolvemos</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em]">
              Cuando la operación necesita una respuesta concreta.
            </h2>
            <ul className="mt-8 flex flex-col gap-4">
              {detail.problems.map((problem) => (
                <li key={problem} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-brand-red" />
                  {problem}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-white/[0.025] p-6">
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
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white/[0.015] py-20 sm:py-24">
        <div className="shell">
          <p className="mono-label">Soluciones incluidas</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
            Alcance adaptable al contexto del proyecto.
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {detail.included.map((item, index) => (
              <article key={item} className="rounded-xl border border-line bg-black/30 p-5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-brand-orange">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono-label">Alcance y entregables</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em]">
              Qué puede formar parte del trabajo.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              El alcance exacto se acuerda después del relevamiento. No se incluyen
              tiempos, garantías ni resultados que no hayan sido definidos.
            </p>
          </div>
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-line p-5">
              <h3 className="text-sm font-semibold">Alcance posible</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {detail.scope.map((item) => (
                  <li key={item} className="text-xs leading-relaxed text-muted">{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line p-5">
              <h3 className="text-sm font-semibold">Entregables posibles</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {detail.deliverables.map((item) => (
                  <li key={item} className="text-xs leading-relaxed text-muted">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line py-20 sm:py-24">
        <div className="shell">
          <p className="mono-label">Proceso de trabajo</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {detail.process.map((step, index) => (
              <article key={step} className="border-t border-line pt-5">
                <span className="font-mono text-[10px] text-brand-yellow">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{step}</p>
              </article>
            ))}
          </div>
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
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <CircleHelp className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em]">
              Preguntas frecuentes
            </h2>
          </div>
          <div className="lg:col-span-8">
            {detail.faqs.map((faq) => (
              <details key={faq.question} className="group border-t border-line py-5">
                <summary className="cursor-pointer list-none text-sm font-medium text-paper">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </details>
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
