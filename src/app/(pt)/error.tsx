"use client";

export default function ErrorPt({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="shell flex min-h-dvh flex-col items-center justify-center text-center">
      <p className="mono-label">Ocorreu um erro</p>
      <h1 className="mt-5 text-3xl font-semibold text-paper">
        Não foi possível carregar esta página.
      </h1>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 rounded-full border border-line px-5 py-3 text-sm text-paper transition-colors hover:border-line-strong"
      >
        Tentar novamente
      </button>
    </main>
  );
}
