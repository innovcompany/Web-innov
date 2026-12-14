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
  pt: {
    skip: "Pular para o conteúdo",
    navLabel: "Navegação principal",
    navMobile: "Navegação móvel",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    menuDialog: "Menu móvel",
    talk: "Vamos conversar",
    contact: "Contato",
    sections: "Seções",
    navigation: "Navegação",
    services: "Serviços",
    rights: "Todos os direitos reservados",
    backToTop: "Voltar ao topo",
    loading: "Carregando…",
    language: "Idioma",
    switchTo: "Ver em português",
    whatsapp: "Fale conosco pelo WhatsApp",
    otherProjects: "Outros projetos",
    home: "Início",
  },
};

export function getUi(locale: Locale = "es"): UiCopy {
  return ui[locale];
}
