import { servicios, type Servicio } from "@/content/servicios";
import { contact, site, socialLinks } from "@/content/site";

export const SITEMAP_LAST_MODIFIED = "2026-12-12T00:00:00Z";

export function absoluteUrl(pathname = "/"): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${site.url}${clean === "/" ? "" : clean}`;
}

export function organizationJsonLd(): Record<string, unknown> {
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

export function websiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#sitio`,
    name: site.legalName,
    url: site.url,
    inLanguage: "es-AR",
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
  service: Servicio,
  description: string,
): Record<string, unknown> {
  const url = absoluteUrl(`/servicios/${service.id}`);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#servicio`,
    name: service.title,
    description,
    url,
    provider: { "@id": `${site.url}/#organizacion` },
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
