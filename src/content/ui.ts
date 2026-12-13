import type { Locale } from "@/lib/i18n";

export type UiCopy = {
  skip: string;
  navLabel: string;
  navMobile: string;
  menuOpen: string;
  menuClose: string;
  menuDialog: string;
  talk: string;
  contact: string;
  sections: string;
  navigation: string;
  services: string;
  rights: string;
  backToTop: string;
  loading: string;
  language: string;
  switchTo: string;
  whatsapp: string;
  otherProjects: string;
  home: string;
};

const ui: Record<Locale, UiCopy> = {
  es: {
    skip: "Saltar al contenido",
    navLabel: "Navegación principal",
    navMobile: "Navegación móvil",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    menuDialog: "Menú móvil",
    talk: "Hablemos",
    contact: "Contacto",
    sections: "Secciones",
    navigation: "Navegación",
    services: "Servicios",
    rights: "Todos los derechos reservados",
    backToTop: "Volver arriba",
    loading: "Cargando…",
    language: "Idioma",
    switchTo: "Ver en inglés",
    whatsapp: "Escribinos por WhatsApp",
    otherProjects: "Otros proyectos",
    home: "Inicio",
  },
  en: {
    skip: "Skip to content",
    navLabel: "Main navigation",
    navMobile: "Mobile navigation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuDialog: "Mobile menu",
    talk: "Let's talk",
    contact: "Contact",
    sections: "Sections",
    navigation: "Navigation",
    services: "Services",
    rights: "All rights reserved",
    backToTop: "Back to top",
    loading: "Loading…",
    language: "Language",
    switchTo: "View in Spanish",
    whatsapp: "Message us on WhatsApp",
    otherProjects: "Other projects",
    home: "Home",
  },
};

export function getUi(locale: Locale = "es"): UiCopy {
  return ui[locale];
}
