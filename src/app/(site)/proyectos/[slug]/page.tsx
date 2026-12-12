import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FlaskConical, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { ProjectVisual } from "@/components/visual/project-visual";
import { getProyecto, proyectos } from "@/content/proyectos";
import { site } from "@/content/site";
import { breadcrumbJsonLd } from "@/lib/seo";

type ProyectoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return proyectos.map((proyecto) => ({ slug: proyecto.slug }));
}

export async function generateMetadata({
  params,
}: ProyectoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = getProyecto(slug);

  if (!proyecto) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: proyecto.title,
    description: proyecto.summary,
    alternates: { canonical: `/proyectos/${proyecto.slug}` },
    openGraph: {
      title: `${proyecto.title} — Laboratorio INNOV`,
      description: proyecto.summary,
      url: `/proyectos/${proyecto.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${proyecto.title} — Laboratorio INNOV`,
      description: proyecto.summary,
    },
  };
}

export default async function ProyectoPage({ params }: ProyectoPageProps) {
  const { slug } = await params;
  const proyecto = getProyecto(slug);

  if (!proyecto) notFound();

  const otros = proyectos.filter((item) => item.slug !== proyecto.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Proyectos", path: "/proyectos" },
          { name: proyecto.title, path: `/proyectos/${proyecto.slug}` },
        ])}
      />

      <article className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[30rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,139,53,0.12),transparent_62%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-[0.14] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_65%)]"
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
                <Link href="/proyectos" className="transition-colors hover:text-paper">
                  Proyectos
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/70">
                {proyecto.title}
              </li>
            </ol>
          </nav>

          <Reveal variant="fade">
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/[0.08] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-brand-yellow uppercase">
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                {proyecto.estado}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
                {proyecto.kicker}
              </span>
            </div>
          </Reveal>

          <ScrollDrift className="mt-6" from={14} to={-10}>
            <TextReveal
              as="h1"
              text={proyecto.title}
              className="max-w-3xl text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
            />
          </ScrollDrift>

          <Reveal variant="up" delay={160}>
            <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-lg">
              {proyecto.summary}
            </p>
          </Reveal>

          <Reveal variant="scale" delay={260}>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contacto">
                Hablemos de tu proyecto
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/proyectos" variant="outline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Volver al laboratorio
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal variant="blur" delay={120}>
            <div className="tech-corners relative mt-12 overflow-hidden rounded-2xl border border-line">
              <ProjectVisual
                preview={proyecto.preview}
                accent={proyecto.accent}
                className="aspect-[16/10] w-full sm:aspect-[16/8]"
              />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Reveal variant="fade">
                <h2 className="mono-label">El enfoque</h2>
              </Reveal>
              <Reveal variant="up" delay={80}>
                <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-muted">
                  {proyecto.description.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal variant="fade" delay={120}>
                <h2 className="mono-label mt-12">Qué demuestra</h2>
              </Reveal>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {proyecto.demoScope.map((item, index) => (
                  <Reveal key={item} delay={index * 60} className="h-full">
                    <li className="tech-corners relative flex h-full gap-3 overflow-hidden rounded-xl border border-line bg-white/[0.02] p-4 text-[0.8275rem] leading-relaxed text-white/75">
                      <span className="font-mono text-[10px] text-brand-orange">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal variant="right" delay={120} className="lg:col-span-4">
              <aside>
              <div className="tech-corners relative rounded-2xl border border-line bg-surface/60 p-6">
                <h2 className="mono-label">Ficha</h2>

                <dl className="mt-5 flex flex-col gap-4 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <dt className="text-dim">Tipo</dt>
                    <dd className="text-right text-white/80">Demo interna</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <dt className="text-dim">Datos</dt>
                    <dd className="text-right text-white/80">Ficticios</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <dt className="text-dim">Capacidades</dt>
                    <dd className="text-right text-white/80">
                      {proyecto.capabilities.join(" · ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-dim">Stack</dt>
                    <dd className="mt-3 flex flex-wrap justify-end gap-1.5">
                      {proyecto.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-white/[0.02] p-5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                  aria-hidden="true"
                />
                <p className="text-[0.78rem] leading-relaxed text-muted">
                  Esta pieza forma parte del Laboratorio INNOV: una demostración
                  propia. No representa un cliente ni resultados reales.
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-5">
                <p className="text-[0.78rem] leading-relaxed text-muted">
                  ¿Querés ver una demo funcionando o adaptar esta idea a tu
                  operación?
                </p>
                <Link
                  href="/contacto"
                  className="group mt-3 inline-flex items-center gap-2 text-sm font-medium text-brand-yellow"
                >
                  Coordinemos una llamada
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              </aside>
            </Reveal>
          </div>

          {otros.length > 0 ? (
            <Reveal className="mt-20 border-t border-line pt-10">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-lg font-medium tracking-tight text-paper">
                  Otros proyectos del laboratorio
                </h2>
                <span className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
                  {site.name}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {otros.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/proyectos/${item.slug}`}
                    className="group tech-corners relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-white/[0.02] px-5 py-4 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
                  >
                    <span>
                      <span className="block font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                        {item.kicker}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-paper">
                        {item.title}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-yellow"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </Reveal>
          ) : null}
        </div>
      </article>
    </>
  );
}
