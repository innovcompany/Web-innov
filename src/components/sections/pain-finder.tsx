"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { homeCopy } from "@/content/home";
import { getServicio, servicioHref } from "@/content/servicios";
import { contact } from "@/content/site";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

/** Diagnóstico rápido: el visitante elige su problema y escribe con el mensaje armado. */
export function PainFinder({ locale }: { locale: Locale }) {
  const t = homeCopy[locale].finder;
  const [selectedId, setSelectedId] = useState(t.items[0]!.id);
  const selected = t.items.find((item) => item.id === selectedId) ?? t.items[0]!;
  const servicio = getServicio(locale, selected.servicio);

  return (
    <div className="tech-corners rounded-3xl border border-line-strong bg-black/70 p-5 backdrop-blur-md sm:p-7">
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-paper">{t.title}</h2>
      <p className="mt-1 text-sm text-muted">{t.hint}</p>

      <div className="mt-5 flex flex-col gap-2">
        {t.items.map((item) => {
          const active = item.id === selected.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-[border-color,background-color,transform] duration-300 hover:translate-x-1",
                active
                  ? "border-brand-orange/70 bg-brand-orange/10 text-paper"
                  : "border-line bg-white/[0.02] text-muted hover:border-line-strong hover:text-paper",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  active ? "bg-gradient-brand" : "bg-white/20",
                )}
              />
              {item.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-5 border-t border-line pt-5">
        <p key={selected.id} className="min-h-[4.5rem] animate-[fade-up_.45s_var(--ease-brand)] text-sm leading-relaxed text-paper">
          {selected.answer}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          {contact.whatsapp ? (
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(selected.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.cta}
            </a>
          ) : null}
          {servicio ? (
            <Link href={servicioHref(locale, servicio)} className="inline-flex items-center gap-1.5 text-sm text-brand-yellow hover:underline">
              {t.more}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
