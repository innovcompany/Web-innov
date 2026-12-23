import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Logo } from "@/components/ui/logo";
import { getServicios, servicioHref } from "@/content/servicios";
import {
  contact,
  getContactLocation,
  getLegalLinks,
  getNavigation,
  getSite,
  phoneHref,
  socialLinks,
  whatsappHref,
} from "@/content/site";
import { getUi } from "@/content/ui";
import { HomeLanguagePicker } from "@/components/layout/home-language-picker";
import { localeHref, type Locale } from "@/lib/i18n";

type FooterProps = {
  logoUrl: string | null;
  locale: Locale;
};

export function Footer({ logoUrl, locale }: FooterProps) {
  const ui = getUi(locale);
  const site = getSite(locale);
  const navigation = getNavigation(locale).map((item) => ({
    ...item,
    href: localeHref(locale, item.href),
  }));
  const servicios = getServicios(locale);
  const legalLinks = getLegalLinks(locale).map((link) => ({
    ...link,
    href: localeHref(locale, link.href),
  }));
  const whatsapp = whatsappHref(locale);
  const phone = phoneHref();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-void">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-brand-orange/[0.07] blur-[100px]"
      />

      <div className="shell relative py-16 md:py-20">
        <Reveal variant="fade">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="flex flex-col gap-6 md:col-span-5">
            <Logo src={logoUrl} adaptive href={localeHref(locale, "/")} />
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {site.description}
            </p>

            {socialLinks.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-paper"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav aria-label={ui.sections} className="md:col-span-2">
            <h2 className="mono-label">{ui.navigation}</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {navigation.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={ui.services} className="md:col-span-3">
            <h2 className="mono-label">{ui.services}</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {servicios.map((servicio) => (
                <li key={servicio.id}>
                  <Link
                    href={servicioHref(locale, servicio)}
                    className="text-sm text-muted transition-colors hover:text-paper"
                  >
                    {servicio.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="mono-label">{ui.contact}</h2>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {contact.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all text-muted transition-colors hover:text-paper"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {whatsapp ? (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-paper"
                  >
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {phone ? (
                <li>
                  <a
                    href={phone}
                    className="text-muted transition-colors hover:text-paper"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              <li className="text-dim">{getContactLocation(locale)}</li>
            </ul>
          </div>
        </div>
        </Reveal>

        <div className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-line-strong to-transparent" />

        <div className="mt-6 flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] tracking-[0.14em] text-dim uppercase">
            © {year} {site.legalName} · {ui.rights}
          </p>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <HomeLanguagePicker locale={locale} />
            </li>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-dim transition-colors hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="#inicio"
                className="group inline-flex items-center gap-1.5 text-xs text-dim transition-colors hover:text-paper"
              >
                {ui.backToTop}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
