/**
 * Identidad y configuración central del sitio.
 * Los datos comerciales se toman de variables de entorno para no
 * inventar información: si una variable no está definida o no es válida,
 * el canal correspondiente queda oculto.
 */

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

export const site = {
  name: "INNOV",
  legalName: "INNOV.company",
  url: rawUrl ?? "https://innov.company",
  locale: "es_AR",
  lang: "es",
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
  { id: "contacto", label: "Contacto", href: "/contacto" },
] as const;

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

export function whatsappHref(): string | null {
  if (!contact.whatsapp) return null;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;
}

export function mailtoHref(subject = "Consulta desde innov.company"): string | null {
  if (!contact.email) return null;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

export function phoneHref(): string | null {
  if (!contact.phone) return null;
  return `tel:${contact.phone.replace(/[\s().-]/g, "")}`;
}

export const legalLinks = [
  { label: "Política de privacidad", href: "/privacidad" },
  { label: "Términos de uso", href: "/terminos" },
] as const;
