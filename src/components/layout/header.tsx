"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { navigation, contact, whatsappHref } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type HeaderProps = {
  logoUrl: string | null;
};

export function Header({ logoUrl }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("inicio");
  const [menu, setMenu] = useState({ path: pathname, open: false });
  const frameRef = useRef(0);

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
    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = 0;
        setScrolled(window.scrollY > 16);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), [setOpen]);

  const whatsapp = whatsappHref();

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-b border-line bg-black/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <Logo src={logoUrl} priority className="relative z-10" />

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const active = pathname === "/" && activeId === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "group relative rounded-full px-3.5 py-2 text-[0.8125rem] transition-colors duration-300",
                    active ? "text-paper" : "text-muted hover:text-paper",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-brand transition-transform duration-500 [transition-timing-function:var(--ease-brand)]",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ButtonLink
              href="/#contacto"
              variant="outline"
              className="px-5 py-2.5 text-[0.8125rem]"
            >
              Hablemos
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white/[0.03] text-paper transition-colors hover:bg-white/[0.08] lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-movil"
            key="menu-movil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid opacity-[0.16] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
            />
            <div className="shell relative flex h-full flex-col justify-between pt-28 pb-10">
              <nav aria-label="Navegación móvil">
                <ul className="flex flex-col">
                  {navigation.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.06 + index * 0.05,
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="border-b border-line/70"
                    >
                      <a
                        href={item.href}
                        onClick={close}
                        className="group flex items-baseline justify-between gap-4 py-4"
                      >
                        <span className="font-display text-[clamp(1.75rem,7vw,2.6rem)] font-medium tracking-[-0.04em] text-paper transition-colors group-hover:text-brand-yellow">
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="flex flex-col gap-4"
              >
                <div className="hairline" aria-hidden="true" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="mono-label">Contacto</span>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm text-paper underline-offset-4 hover:underline"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <span className="text-sm text-muted">{contact.location}</span>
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
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
