import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { getNavigation, getSite } from "@/content/site";
import { localeHref } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(getSite("en").url),
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFoundEn() {
  const navigation = getNavigation("en").map((item) => ({
    ...item,
    href: localeHref("en", item.href),
  }));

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
          This page doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          The link may be incomplete or the page may have moved. Let&apos;s go
          back to a known place.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/en">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </ButtonLink>
          <ButtonLink href="/en/contact" variant="outline">
            Let&apos;s talk about your project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <nav aria-label="Site sections" className="mt-12">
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
