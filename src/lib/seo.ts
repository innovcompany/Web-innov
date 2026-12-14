import { getServicios, servicioHref, type Servicio } from "@/content/servicios";
import { contact, getSite, socialLinks } from "@/content/site";
import { type Locale } from "@/lib/i18n";

export const SITEMAP_LAST_MODIFIED = "2026-12-12T00:00:00Z";

export function absoluteUrl(pathname = "/"): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${getSite("es").url}${clean === "/" ? "" : clean}`;
}

export function organizationJsonLd(
  locale: Locale = "es",
): Record<string, unknown> {
  const site = getSite(locale);
  const servicios = getServicios(locale);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organizacion`,
    name: site.legalName,
    url: site.url,
    description: site.description,
    areaServed: { "@type": "Country", name: "Argentina" },
    knowsAbout: servicios.map((servicio) => servicio.title),
    ...(socialLinks.length > 0
      ? { sameAs: socialLinks.map((link) => link.href) }
      : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
  };
}

export function websiteJsonLd(locale: Locale = "es"): Record<string, unknown> {
  const site = getSite(locale);

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#sitio`,
    name: site.legalName,
    url: locale === "es" ? site.url : `${site.url}/${locale}`,
    inLanguage: locale === "en" ? "en-US" : locale === "pt" ? "pt-BR" : "es-AR",
    publisher: { "@id": `${site.url}/#organizacion` },
  };
}

export function breadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd(
  locale: Locale,
  service: Servicio,
  description: string,
): Record<string, unknown> {
  const url = absoluteUrl(servicioHref(locale, service));

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#servicio`,
    name: service.title,
    description,
    url,
    inLanguage: locale === "en" ? "en-US" : locale === "pt" ? "pt-BR" : "es-AR",
    provider: { "@id": `${getSite(locale).url}/#organizacion` },
  };
}

export function faqJsonLd(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
