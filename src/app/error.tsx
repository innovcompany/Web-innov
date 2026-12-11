"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, TriangleAlert } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] Error no controlado:", error);
  }, [error]);

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[26rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,35,40,0.16),transparent_65%)] blur-3xl"
      />

      <div className="relative w-full max-w-lg text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-brand-red/30 bg-brand-red/10">
          <TriangleAlert className="h-6 w-6 text-brand-red" aria-hidden="true" />
        </span>

        <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
          Algo no salió como esperábamos.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Ocurrió un error al cargar esta página. Podés intentar nuevamente; si
          el problema persiste, escribinos desde la página de contacto.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-ink transition-[filter,transform] duration-300 hover:-translate-y-0.5 hover:brightness-110"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reintentar
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-line-strong bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-white/[0.06]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>

        {error.digest ? (
          <p className="mt-8 font-mono text-[10px] tracking-[0.14em] text-dim uppercase">
            Referencia: {error.digest}
          </p>
        ) : null}
      </div>
    </main>
  );
}
