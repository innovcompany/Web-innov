import Link from "next/link";

import { localeHref } from "@/lib/i18n";

export default function NotFoundPt() {
  return (
    <main className="shell flex min-h-dvh flex-col items-center justify-center text-center">
      <p className="mono-label">404 · Página não encontrada</p>
      <h1 className="mt-5 text-3xl font-semibold text-paper">
        Este endereço não existe.
      </h1>
      <Link
        href={localeHref("pt", "/")}
        className="mt-8 rounded-full border border-line px-5 py-3 text-sm text-paper transition-colors hover:border-line-strong"
      >
        Voltar ao início
      </Link>
    </main>
  );
}
