"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import {
  contact,
  getContactLocation,
  getNavigation,
  whatsappHref,
} from "@/content/site";
import { getUi } from "@/content/ui";
import { cn } from "@/lib/cn";
import { localeHref, type Locale } from "@/lib/i18n";

type HeaderProps = {
  logoUrl: string | null;
  locale: Locale;
};

export function Header({ logoUrl, locale }: HeaderProps) {
  const pathname = usePathname();
  const ui = getUi(locale);
  const navigation = getNavigation(locale).map((item) => ({
    ...item,
    href: localeHref(locale, item.href),
  }));
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [menu, setMenu] = useState({ path: pathname, open: false });
  const frameRef = useRef(0);
  const lastScrollRef = useRef(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  // El menú se cierra solo cuando cambia la ruta, sin efectos adicionales.
  const open = menu.open && menu.path === pathname;
  const setOpen = useCallback(
    (value: boolean | ((previous: boolean) => boolean)) => {
      setMenu((previous) => {
        const current = previous.path === pathname ? previous.open : false;
        return {
          path: pathname,
          open: typeof value === "function" ? value(current) : value,
        };
      });
    },
    [pathname],
  );

  useEffect(() => {
    lastScrollRef.current = window.scrollY;

    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = 0;

        const y = window.scrollY;
        const previous = lastScrollRef.current;
        const delta = y - previous;

        setScrolled(y > 16);
        setCompact(y > 48);

        // La barra de opciones se esconde al bajar y reaparece al subir.
        // El logo y el botón móvil quedan siempre fijos.
        // Con la barra fija, las opciones quedan siempre visibles en desktop.
        void delta;
        setNavHidden(false);

        lastScrollRef.current = y;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    };
  }, []);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        requestAnimationFrame(() => buttonRef.current?.focus());
      }
      return;
    }

    wasOpenRef.current = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => firstLinkRef.current?.focus());
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  const close = useCallback(() => setOpen(false), [setOpen]);

  const whatsapp = whatsappHref(locale);

  const isActive = (href: string) =>
    href === "/" || href === "/en"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60]">
        {/* Barra fija: aparece al hacer scroll para que el contenido nunca quede bajo el logo. */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 border-b border-line bg-black/80 backdrop-blur-xl transition-opacity duration-500 [transition-timing-function:var(--ease-brand)]",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "shell relative flex items-center justify-between gap-4 transition-[height] duration-500 [transition-timing-function:var(--ease-brand)]",
            compact ? "h-14" : "h-[4.5rem]",
          )}
        >
          <Logo
            src={logoUrl}
            priority
            adaptive
            compact={compact}
            href={localeHref(locale, "/")}
            onClick={(event) => {
              // Ya en la portada: subir suave en vez de recargar la ruta.
              if (pathname === localeHref(locale, "/")) {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="pointer-events-auto relative z-10"
          />

          <nav
            aria-label={ui.navLabel}
            style={{
              transform: navHidden
                ? "translate3d(0, -88px, 0)"
                : "translate3d(0, 0, 0)",
              opacity: navHidden ? 0 : 1,
            }}
            className={cn(
              "pointer-events-auto hidden items-center gap-0.5 rounded-full border px-1.5 py-1.5 backdrop-blur-xl transition-[transform,opacity,background-color,border-color] duration-[450ms] [transition-timing-function:var(--ease-brand)] lg:flex",
              scrolled
                ? "border-line-strong bg-black/80 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)]"
                : "border-line bg-black/45",
            )}
          >
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <a
                  key={item.id}
                  href={item.href}
                  hrefLang={locale}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "group relative rounded-full px-3 py-2 text-[0.78rem] transition-colors duration-300 xl:text-[0.8125rem]",
                    active
                      ? "bg-white/[0.07] text-paper"
                      : "text-muted hover:bg-white/[0.04] hover:text-paper",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-gradient-brand transition-transform duration-500 [transition-timing-function:var(--ease-brand)]",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </a>
              );
            })}

            <ButtonLink
              href={localeHref(locale, "/contacto")}
              className="ml-1.5 px-4 py-2 text-[0.78rem] xl:text-[0.8125rem]"
            >
              {ui.talk}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? ui.menuClose : ui.menuOpen}
            className="pointer-events-auto relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-black/60 text-paper backdrop-blur-xl transition-colors hover:bg-white/[0.08] lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={menuRef}
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label={ui.menuDialog}
          className="menu-overlay fixed inset-0 z-50 bg-black/95 backdrop-blur-xl lg:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid opacity-[0.16] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
          />
          <div className="shell relative flex h-full flex-col justify-between pt-28 pb-10">
            <nav aria-label={ui.navMobile}>
              <ul className="flex flex-col">
                {navigation.map((item, index) => {
                  const active = isActive(item.href);

                  return (
                    <li
                      key={item.id}
                      style={{ animationDelay: `${0.06 + index * 0.05}s` }}
                      className="menu-item border-b border-line/70"
                    >
                      <a
                        ref={index === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        hrefLang={locale}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline justify-between gap-4 py-4"
                      >
                        <span
                          className={cn(
                            "font-display text-[clamp(1.55rem,6.5vw,2.25rem)] font-medium tracking-[-0.04em] transition-colors group-hover:text-brand-yellow",
                            active ? "text-brand-yellow" : "text-paper",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div
              style={{ animationDelay: "0.35s" }}
              className="menu-item flex flex-col gap-4"
            >
              <div className="hairline" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="mono-label">{ui.contact}</span>
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm text-paper underline-offset-4 hover:underline"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <span className="text-sm text-muted">
                      {getContactLocation(locale)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {whatsapp ? (
                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-brand-yellow underline-offset-4 hover:underline"
                    >
                      WhatsApp
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
