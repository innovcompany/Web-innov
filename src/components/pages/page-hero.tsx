import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta?: string;
  ctaHref?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  cta = "Hablemos de tu proyecto",
  ctaHref = "/contacto",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-32 pb-20 sm:pt-36 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[66rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,139,53,0.13),transparent_64%)] blur-3xl"
      />
      <div className="shell relative">
        <p className="mono-label">{eyebrow}</p>
        <h1 className="display-title mt-6 w-full max-w-none text-[clamp(2.7rem,5vw,5.6rem)] lg:whitespace-nowrap">
          {title}
        </h1>
        <div className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
          <ButtonLink href={ctaHref} className="shrink-0">
            {cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
