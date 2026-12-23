import { ArrowLeft, ExternalLink, LogOut } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/ui/logo";
import { logoutAction } from "@/app/(es)/admin/actions";

type AdminHeaderProps = {
  logoUrl: string | null;
  title?: string;
  backHref?: string;
  backLabel?: string;
};

export function AdminHeader({
  logoUrl,
  title = "Consultas",
  backHref = "/admin",
  backLabel = "Volver al listado",
}: AdminHeaderProps) {
  return (
    <header className="border-b border-line bg-void/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-5">
          <Logo src={logoUrl} adaptive href="/" />
          <span className="hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
          <span className="hidden font-mono text-[10px] tracking-[0.18em] text-dim uppercase sm:block">
            Panel · {title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-muted transition-colors hover:border-line-strong hover:text-paper"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {backLabel}
          </Link>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-muted transition-colors hover:border-line-strong hover:text-paper sm:inline-flex"
          >
            Ver sitio
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-red/30 bg-brand-red/10 px-3.5 py-2 text-xs text-brand-red transition-colors hover:bg-brand-red/15"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Salir
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
