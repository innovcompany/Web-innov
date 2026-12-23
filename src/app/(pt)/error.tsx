"use client";

import { useRecover } from "@/lib/use-recover";
export default function ErrorPt({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useRecover(error);
  return (
    <main className="shell flex min-h-dvh flex-col items-center justify-center text-center">
      <p className="mono-label">Ocorreu um erro</p>
      <h1 className="mt-5 text-3xl font-semibold text-paper">
        Não foi possível carregar esta página.
      </h1>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-8 rounded-full border border-line px-5 py-3 text-sm text-paper transition-colors hover:border-line-strong"
      >
        Tentar novamente
      </button>
    </main>
  );
}
