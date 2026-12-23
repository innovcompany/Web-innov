import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/visual/project-visual";
import { homeCopy } from "@/content/home";
import { getProyectos, tipoLabel } from "@/content/proyectos";
import { localeHref, type Locale } from "@/lib/i18n";

const DESTACADOS = ["innov-core", "portal-inmobiliario", "flujo-automatizado"];

export function HomeProjects({ locale }: { locale: Locale }) {
  const t = homeCopy[locale].projects;
  // El mismo orden en los tres idiomas; `slug` es el identificador canónico.
  const items = getProyectos(locale).filter((p) => DESTACADOS.includes(p.slug));

  return (
    <section className="relative border-t border-line py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {items.map((proyecto, index) => (
            <Reveal key={proyecto.slug} delay={index * 90} className="h-full">
              <TiltCard className="h-full">
                <Link
                  href={localeHref(locale, `/proyectos/${proyecto.slug}`)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white/[0.02] p-4 transition-colors hover:border-line-strong"
                >
                  <div aria-hidden="true" className="aspect-[4/3] overflow-hidden rounded-xl border border-line">
                    <ProjectVisual preview={proyecto.preview} accent={proyecto.accent} locale={locale} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <p className="mono-label mt-5">{tipoLabel(locale, proyecto.estado)}</p>
                  <h3 className="mt-2 text-lg font-semibold text-paper">{proyecto.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{proyecto.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-medium text-brand-yellow">
                    {t.open}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link href={localeHref(locale, "/proyectos")} className="text-sm text-muted underline-offset-4 hover:text-paper hover:underline">
            {t.all}
          </Link>
        </p>
      </div>
    </section>
  );
}
