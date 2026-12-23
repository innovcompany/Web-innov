"use client";

import { Check } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { homeCopy } from "@/content/home";
import { getProceso } from "@/content/proceso";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

/** Las cinco etapas como pestañas, navegables también con flechas. */
export function ProcessExplorer({ locale }: { locale: Locale }) {
  const t = homeCopy[locale].process;
  const pasos = getProceso(locale);
  const [active, setActive] = useState(0);
  const paso = pasos[active] ?? pasos[0]!;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (active + delta + pasos.length) % pasos.length;
    setActive(next);
    document.getElementById(`paso-tab-${next}`)?.focus();
  }

  return (
    <div className="mt-12">
      <div role="tablist" aria-label={t.tabs} onKeyDown={onKeyDown} className="grid grid-cols-5 gap-2">
        {pasos.map((item, index) => (
          <button
            key={item.index}
            id={`paso-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls="paso-panel"
            aria-label={item.title}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className="group cursor-pointer text-left"
          >
            <span className={cn("block h-1 rounded-full transition-colors duration-500", index <= active ? "bg-gradient-brand" : "bg-white/15")} />
            <span className={cn("mt-3 block font-mono text-xs", index === active ? "text-brand-yellow" : "text-dim group-hover:text-paper")}>
              {item.index}
            </span>
            <span className={cn("mt-1 hidden text-sm lg:block", index === active ? "text-paper" : "text-muted group-hover:text-paper")}>
              {item.title}
            </span>
          </button>
        ))}
      </div>

      <div id="paso-panel" role="tabpanel" aria-labelledby={`paso-tab-${active}`} className="mt-8 rounded-2xl border border-line bg-white/[0.02] p-6 sm:p-9">
        <div key={paso.index} className="grid animate-[fade-up_.45s_var(--ease-brand)] gap-7 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.025em] text-paper">{paso.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{paso.detail}</p>
          </div>
          <ul className="flex flex-col gap-3 self-center">
            {paso.items.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-paper">
                <Check className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
