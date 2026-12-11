/**
 * Identidad y configuración central del sitio.
 * Los datos comerciales se toman de variables de entorno para no
 * inventar información: si una variable no está definida, el canal
 * correspondiente queda deshabilitado y se identifica como pendiente.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const site = {
  name: "INNOV",
  legalName: "INNOV.company",
  url: (rawUrl && rawUrl.length > 0 ? rawUrl : "https://innov.company").replace(/\/+$/, ""),
  locale: "es_AR",
  lang: "es",
  tagline: "Tecnología aplicada a negocios",
  description:
    "Desarrollamos sitios web, sistemas de gestión, automatizaciones e integraciones tecnológicas para empresas que quieren crecer sobre bases digitales sólidas.",
  shortDescription:
    "Desarrollo de software, sistemas a medida e integraciones para empresas.",
  foundingLocation: "Argentina",
  keywords: [
    "desarrollo web",
    "sistemas de gestión a medida",
    "automatización de procesos",
    "integraciones tecnológicas",
    "consultoría tecnológica",
    "software para empresas",
    "Argentina",
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navigation: readonly NavItem[] = [
  { id: "inicio", label: "Inicio", href: "/#inicio" },
  { id: "nosotros", label: "Nosotros", href: "/#nosotros" },
  { id: "servicios", label: "Servicios", href: "/#servicios" },
  { id: "proyectos", label: "Proyectos", href: "/#proyectos" },
  { id: "metodologia", label: "Metodología", href: "/#metodologia" },
  { id: "contacto", label: "Contacto", href: "/#contacto" },
] as const;

function digitsOnly(value: string | undefined): string {
  return (value ?? "").replace(/\D/g, "");
}

const whatsappNumber = digitsOnly(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || null,
  whatsapp: whatsappNumber.length >= 8 ? whatsappNumber : null,
  whatsappMessage:
    "Hola INNOV, quiero contarles sobre un proyecto que tengo en mente.",
  location: "Argentina · Trabajo remoto",
} as const;

export type SocialLink = {
  label: string;
  href: string;
};

export const socialLinks: readonly SocialLink[] = [
  { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ?? "" },
  { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ?? "" },
  { label: "GitHub", href: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ?? "" },
].filter((link) => link.href.length > 0);

export function whatsappHref(): string | null {
  if (!contact.whatsapp) return null;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;
}

export function mailtoHref(subject = "Consulta desde innov.company"): string | null {
  if (!contact.email) return null;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

export const legalLinks = [
  { label: "Política de privacidad", href: "/privacidad" },
  { label: "Términos de uso", href: "/terminos" },
] as const;
