import { MessageCircle, Phone } from "lucide-react";

import { whatsappHref } from "@/content/site";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

type WhatsAppFabProps = {
  locale?: Locale;
};

export function WhatsAppFab({ locale = "es" }: WhatsAppFabProps) {
  const href = whatsappHref(locale);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={getUi(locale).whatsapp}
      className="group fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-gradient-brand text-ink shadow-[0_18px_45px_-14px_color-mix(in_srgb,var(--color-brand-orange)_65%,transparent)] transition-transform duration-300 [transition-timing-function:var(--ease-brand)] hover:-translate-y-0.5 hover:brightness-110 focus-visible:-translate-y-0.5 sm:right-7 sm:bottom-7"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-pulse-soft rounded-full bg-brand-orange/25 blur-md"
      />
      <MessageCircle className="relative h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
      <Phone
        className="absolute h-3.5 w-3.5"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    </a>
  );
}
