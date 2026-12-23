import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { getSite } from "@/content/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSite("es").url),
  title: "Página no encontrada · Page not found",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className="bg-ink">
      <body className="min-h-dvh bg-ink font-sans text-paper antialiased">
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
              Esta página no existe · This page doesn&apos;t exist
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              Puede que el enlace esté incompleto o que la página se haya movido.
              <br />
              The link may be incomplete or the page may have moved.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-ink transition-[filter,transform] duration-300 hover:-translate-y-0.5 hover:brightness-110"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Ir al inicio · Home
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-line-strong bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-white/[0.06]"
              >
                Contacto · Contact
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/en"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-line-strong bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-white/[0.06]"
              >
                English
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
