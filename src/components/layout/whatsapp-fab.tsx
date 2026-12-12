import { MessageCircle, Phone } from "lucide-react";

import { whatsappHref } from "@/content/site";

export function WhatsAppFab() {
  const href = whatsappHref();
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-gradient-brand text-ink shadow-[0_18px_45px_-14px_rgba(229,139,53,0.65)] transition-transform duration-300 [transition-timing-function:var(--ease-brand)] hover:-translate-y-0.5 hover:brightness-110 focus-visible:-translate-y-0.5 sm:right-7 sm:bottom-7"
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
      <span className="pointer-events-none absolute right-full mr-3 hidden rounded-full border border-line bg-black/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-paper uppercase opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 md:block">
        WhatsApp
      </span>
    </a>
  );
}
