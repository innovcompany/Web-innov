/**
 * Identidad y configuración central del sitio.
 * Los datos comerciales se toman de variables de entorno para no
 * inventar información: si una variable no está definida o no es válida,
 * el canal correspondiente queda oculto.
 */

import type { Locale } from "@/lib/i18n";

function normalizeSiteUrl(value: string | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw);
    if (
      (url.protocol !== "http:" && url.protocol !== "https:") ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

function normalizeEmail(value: string | undefined): string | null {
  const email = value?.trim();
  if (
    !email ||
    email.length > 254 ||
    !/^[A-Za-z0-9.!$&'*+/=_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(
      email,
    )
  ) {
    return null;
  }
  return email;
}

function normalizePhone(value: string | undefined): string | null {
  const phone = value?.trim();
  if (!phone || !/^[+\d][\d\s().-]{5,}$/.test(phone)) return null;
  return phone;
}

function normalizeHttpUrl(value: string | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw);
    if (
      (url.protocol !== "http:" && url.protocol !== "https:") ||
      url.username ||
      url.password
    ) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

const rawUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

const siteBase = {
  name: "INNOV",
  legalName: "INNOV.company",
  url: rawUrl ?? "https://innov-web.innov-company10.workers.dev",
  locale: "es_AR",
  lang: "es",
} as const;

export const site = {
  ...siteBase,
  tagline: "Software a medida, sin límites",
  description:
    "En INNOV desarrollamos software a medida para empresas. Nos adaptamos al contexto de cada cliente y trabajamos con cualquier lenguaje, plataforma o arquitectura que el problema requiera.",
  shortDescription:
    "Software a medida para empresas, con cualquier lenguaje y stack.",
  foundingLocation: "Argentina",
  keywords: [
    "software a medida",
    "desarrollo de software a medida",
    "desarrollo web",
    "sistemas de gestión a medida",
    "automatización de procesos",
    "integraciones tecnológicas",
    "consultoría tecnológica",
    "software para empresas",
    "cualquier lenguaje de programación",
    "Argentina",
  ],
} as const;

export const siteEn = {
  ...siteBase,
  locale: "en_US",
  lang: "en",
  tagline: "Custom software, without limits",
  description:
    "At INNOV we build custom software for companies. We adapt to each client's context and work with whatever language, platform or architecture the problem requires.",
  shortDescription: "Custom software for companies, with any language and stack.",
  foundingLocation: "Argentina",
  keywords: [
    "custom software",
    "custom software development",
    "web development",
    "custom management systems",
    "process automation",
    "technology integrations",
    "technology consulting",
    "enterprise software",
    "any programming language",
    "Argentina",
  ],
} as const;

export const sitePt = {
  ...siteBase,
  locale: "pt_BR",
  lang: "pt-BR",
  tagline: "Software sob medida, sem limites",
  description:
    "Na INNOV desenvolvemos software sob medida para empresas. Adaptamo-nos ao contexto de cada cliente e trabalhamos com a linguagem, a plataforma e a arquitetura que cada desafio exige.",
  shortDescription: "Software sob medida para empresas, com qualquer tecnologia.",
  foundingLocation: "Argentina",
  keywords: [
    "software sob medida",
    "desenvolvimento de software",
    "desenvolvimento web",
    "sistemas de gestão sob medida",
    "automação de processos",
    "integrações tecnológicas",
    "consultoria tecnológica",
    "software para empresas",
    "qualquer linguagem de programação",
    "Argentina",
  ],
} as const;

export type SiteContent = typeof site | typeof siteEn | typeof sitePt;

export function getSite(locale: Locale = "es"): SiteContent {
  return locale === "en" ? siteEn : locale === "pt" ? sitePt : site;
}

export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navigation: readonly NavItem[] = [
  { id: "inicio", label: "Inicio", href: "/" },
  { id: "empresa", label: "Empresa", href: "/empresa" },
  { id: "servicios", label: "Servicios", href: "/servicios" },
  { id: "proyectos", label: "Proyectos", href: "/proyectos" },
  { id: "metodologia", label: "Metodología", href: "/metodologia" },
  {
    id: "talento",
    label: "Trabajá con nosotros",
    href: "/trabaja-con-nosotros",
  },
  { id: "pagos", label: "Pagos", href: "/pagos" },
  { id: "contacto", label: "Contacto", href: "/contacto" },
] as const;

export const navigationEn: readonly NavItem[] = [
  { id: "inicio", label: "Home", href: "/" },
  { id: "empresa", label: "Company", href: "/empresa" },
  { id: "servicios", label: "Services", href: "/servicios" },
  { id: "proyectos", label: "Projects", href: "/proyectos" },
  { id: "metodologia", label: "Methodology", href: "/metodologia" },
  { id: "talento", label: "Careers", href: "/trabaja-con-nosotros" },
  { id: "pagos", label: "Payments", href: "/pagos" },
  { id: "contacto", label: "Contact", href: "/contacto" },
] as const;

export const navigationPt: readonly NavItem[] = [
  { id: "inicio", label: "Início", href: "/" },
  { id: "empresa", label: "Sobre nós", href: "/empresa" },
  { id: "servicios", label: "Serviços", href: "/servicios" },
  { id: "proyectos", label: "Projetos", href: "/proyectos" },
  { id: "metodologia", label: "Metodologia", href: "/metodologia" },
  {
    id: "talento",
    label: "Trabalhe conosco",
    href: "/trabaja-con-nosotros",
  },
  { id: "pagos", label: "Pagamentos", href: "/pagos" },
  { id: "contacto", label: "Contato", href: "/contacto" },
] as const;

export const payoneerPaymentLinks = {
  usd: "https://link.payoneer.com/Token?t=B2D9EE5DC4404829BD057A38BDC3AA59&src=pl",
  eur: "https://link.payoneer.com/Token?t=D3FF3DADD35B4E1BA75117EF915BE50F&src=pl",
} as const;

export function getNavigation(locale: Locale = "es"): readonly NavItem[] {
  return locale === "en" ? navigationEn : locale === "pt" ? navigationPt : navigation;
}

function digitsOnly(value: string | undefined): string {
  return (value ?? "").replace(/\D/g, "");
}

const whatsappNumber = digitsOnly(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "5493513809618",
);
const normalizedWhatsapp =
  whatsappNumber.length >= 8 && whatsappNumber.length <= 15
    ? whatsappNumber
    : null;

export const contact = {
  email: normalizeEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: normalizePhone(
    process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+54 9 3513809618",
  ),
  whatsapp: normalizedWhatsapp,
  whatsappMessage:
    "Hola INNOV, quiero contarles sobre un proyecto que tengo en mente.",
  location: "Argentina · Trabajo remoto",
} as const;

export const contactCopyEn = {
  whatsappMessage:
    "Hi INNOV, I'd like to tell you about a project I have in mind.",
  location: "Argentina · Remote work",
} as const;

export const contactCopyPt = {
  whatsappMessage:
    "Olá, INNOV! Gostaria de conversar sobre um projeto que tenho em mente.",
  location: "Argentina · Atendimento remoto",
} as const;

export function getContactLocation(locale: Locale = "es"): string {
  return locale === "en"
    ? contactCopyEn.location
    : locale === "pt"
      ? contactCopyPt.location
      : contact.location;
}

export type SocialLink = {
  label: string;
  href: string;
};

export const socialLinks: readonly SocialLink[] = [
  {
    label: "LinkedIn",
    href: normalizeHttpUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL) ?? "",
  },
  {
    label: "Instagram",
    href:
      normalizeHttpUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ??
      "https://www.instagram.com/innov.company/",
  },
  {
    label: "GitHub",
    href: normalizeHttpUrl(process.env.NEXT_PUBLIC_GITHUB_URL) ?? "",
  },
].filter((link) => link.href.length > 0);

export function whatsappHref(locale: Locale = "es"): string | null {
  if (!contact.whatsapp) return null;
  const message =
    locale === "en"
      ? contactCopyEn.whatsappMessage
      : locale === "pt"
        ? contactCopyPt.whatsappMessage
        : contact.whatsappMessage;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(
  subject = "Consulta desde innov.company",
  locale: Locale = "es",
): string | null {
  if (!contact.email) return null;
  const localizedSubject =
    locale === "en" && subject === "Consulta desde innov.company"
      ? "Inquiry from innov.company"
      : locale === "pt" && subject === "Consulta desde innov.company"
        ? "Contato pelo site innov.company"
        : subject;
  return `mailto:${contact.email}?subject=${encodeURIComponent(localizedSubject)}`;
}

export function phoneHref(): string | null {
  if (!contact.phone) return null;
  return `tel:${contact.phone.replace(/[\s().-]/g, "")}`;
}

export const legalLinks = [
  { label: "Política de privacidad", href: "/privacidad" },
  { label: "Términos de uso", href: "/terminos" },
] as const;

export const legalLinksEn = [
  { label: "Privacy Policy", href: "/privacidad" },
  { label: "Terms of Use", href: "/terminos" },
] as const;

export const legalLinksPt = [
  { label: "Política de privacidade", href: "/privacidad" },
  { label: "Termos de uso", href: "/terminos" },
] as const;

export function getLegalLinks(locale: Locale = "es") {
  return locale === "en"
    ? legalLinksEn
    : locale === "pt"
      ? legalLinksPt
      : legalLinks;
}
