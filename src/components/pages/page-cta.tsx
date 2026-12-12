import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";

type PageCtaProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function PageCta({
  eyebrow = "Contacto",
  title,
  description,
}: PageCtaProps) {
  return (
    <section className="relative overflow-hidden border-t border-line py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[28rem] w-[66rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,139,53,0.14),transparent_65%)] blur-3xl"
      />
      <div className="shell relative">
        <div className="rounded-3xl border border-line bg-white/[0.025] p-7 sm:p-10 lg:p-14">
          <p className="mono-label">{eyebrow}</p>
          <h2 className="display-title mt-5 w-full max-w-none text-[clamp(2.2rem,3vw,4rem)] lg:whitespace-nowrap">
            {title}
          </h2>
          <div className="mt-5 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
            <ButtonLink href="/contacto" className="shrink-0">
              Iniciar conversación
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
