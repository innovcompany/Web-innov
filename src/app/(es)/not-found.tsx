import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { getSite, navigation } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(getSite("es").url),
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.2] [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[26rem] w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-orange)_14%,transparent),transparent_65%)] blur-3xl"
      />

      <div className="relative w-full max-w-xl text-center">
        <p className="font-mono text-[11px] tracking-[0.3em] text-dim uppercase">
          Error 404
        </p>

        <p className="text-gradient mt-4 font-display text-[clamp(4rem,16vw,9rem)] leading-none font-semibold tracking-[-0.06em]">
          404
        </p>

        <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
          Esta página no existe.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Puede que el enlace esté incompleto o que la página se haya movido.
          Volvamos a un lugar conocido.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </ButtonLink>
          <ButtonLink href="/contacto" variant="outline">
            Hablemos de tu proyecto
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <nav aria-label="Secciones del sitio" className="mt-12">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
