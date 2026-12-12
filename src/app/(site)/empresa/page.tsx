import type { Metadata } from "next";
import { Compass, Sparkles, Target, Telescope } from "lucide-react";

import { PageHero } from "@/components/pages/page-hero";
import { PageCta } from "@/components/pages/page-cta";
import { nosotros } from "@/content/nosotros";

export const metadata: Metadata = {
  title: "Empresa",
  description:
    "Conocé la identidad, misión, visión y forma de trabajo de INNOV.company.",
  alternates: { canonical: "/empresa" },
};

export default function EmpresaPage() {
  const pillars = [
    { icon: Target, title: "Misión", text: nosotros.mision },
    { icon: Telescope, title: "Visión", text: nosotros.vision },
    { icon: Compass, title: "Filosofía", text: nosotros.filosofia },
  ];

  return (
    <>
      <PageHero
        eyebrow="INNOV.company"
        title="Tecnología con criterio, diseñada alrededor del negocio."
        description="Somos una empresa de desarrollo de software que convierte procesos, necesidades y oportunidades en soluciones digitales claras y sostenibles."
      />

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mono-label">Quiénes somos</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              {nosotros.title}
            </h2>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-line p-4">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted">{nosotros.identidad}</p>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5 text-sm leading-relaxed text-muted sm:text-base">
            {nosotros.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white/[0.015] py-20 sm:py-24">
        <div className="shell">
          <p className="mono-label">Identidad</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-line bg-black/30 p-6">
                <Icon className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
                <h2 className="mt-5 text-lg font-semibold">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mono-label">Valores</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em]">
              Lo que sostiene cada decisión.
            </h2>
          </div>
          <div className="lg:col-span-8 grid gap-x-8 sm:grid-cols-2">
            {nosotros.valores.map((valor, index) => (
              <article key={valor.title} className="border-t border-line py-5">
                <span className="font-mono text-[10px] text-brand-orange">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-sm font-semibold">{valor.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{valor.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <div className="shell">
          <p className="mono-label">Forma de trabajar</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {nosotros.formaDeTrabajar.map((item, index) => (
              <article key={item} className="flex gap-4 rounded-xl border border-line p-5">
                <span className="font-mono text-[10px] text-brand-yellow">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-muted">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Convirtamos una necesidad concreta en una solución tecnológica."
        description="Contanos qué está pasando hoy en tu operación y qué necesitás mejorar."
      />
    </>
  );
}
