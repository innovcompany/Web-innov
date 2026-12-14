/**
 * Configuración central de idiomas y rutas.
 *
 * Español vive en la raíz del sitio (`/servicios`) e inglés bajo `/en`
 * (`/en/services`). Las URLs se traducen para que cada idioma tenga slugs
 * naturales, pero el contenido se mantiene enlazado por identificadores
 * estables (por ejemplo `desarrollo-web`).
 */

export const locales = ["es", "en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Slugs de servicios: identificador estable → slug en inglés. */
export const serviceSlugs: Readonly<Record<string, string>> = {
  "desarrollo-web": "web-development",
  "sistemas-a-medida": "custom-systems",
  automatizaciones: "automation",
  integraciones: "integrations",
  "open-source": "open-source",
  "mantenimiento-soporte": "technical-support",
  "consultoria-tecnologica": "technology-consulting",
};

/** Slugs de proyectos: slug español → slug inglés. */
export const projectSlugs: Readonly<Record<string, string>> = {
  "innov-core": "innov-core",
  "portal-inmobiliario": "real-estate-portal",
  "panel-de-operaciones": "operations-dashboard",
  "flujo-automatizado": "automated-workflow",
  "portal-de-consultas": "inquiry-portal",
};

const staticRoutes: Readonly<Record<string, string>> = {
  empresa: "about",
  servicios: "services",
  proyectos: "projects",
  metodologia: "methodology",
  "trabaja-con-nosotros": "careers",
  pagos: "payments",
  contacto: "contact",
  privacidad: "privacy",
  terminos: "terms",
};

const staticRoutesReverse: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(staticRoutes).map(([es, en]) => [en, es]),
);

const portugueseRoutes: Readonly<Record<string, string>> = {
  empresa: "sobre",
  servicios: "servicos",
  proyectos: "projetos",
  metodologia: "metodologia",
  "trabaja-con-nosotros": "trabalhe-conosco",
  pagos: "pagamentos",
  contacto: "contato",
  privacidad: "privacidade",
  terminos: "termos",
};

const portugueseRoutesReverse: Readonly<Record<string, string>> =
  Object.fromEntries(
    Object.entries(portugueseRoutes).map(([es, pt]) => [pt, es]),
  );

const serviceSlugsPt: Readonly<Record<string, string>> = {
  "desarrollo-web": "desenvolvimento-web",
  "sistemas-a-medida": "sistemas-personalizados",
  automatizaciones: "automacao",
  integraciones: "integracoes",
  "open-source": "codigo-aberto",
  "mantenimiento-soporte": "suporte-tecnico",
  "consultoria-tecnologica": "consultoria-tecnologica",
};

export const projectSlugsPt: Readonly<Record<string, string>> = {
  "innov-core": "innov-core",
  "portal-inmobiliario": "portal-imobiliario",
  "panel-de-operaciones": "painel-de-operacoes",
  "flujo-automatizado": "fluxo-automatizado",
  "portal-de-consultas": "portal-de-consultas",
};

function splitQuery(path: string): [string, string] {
  const index = path.indexOf("?");
  if (index === -1) return [path, ""];
  return [path.slice(0, index), path.slice(index)];
}

/** Traduce una ruta española a su equivalente inglesa (sin prefijo). */
function toEnglishPath(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const [first, second] = segments;

  if (!first) return "/en";

  if (first === "servicios") {
    const slug = second ? serviceSlugs[second] : undefined;
    return `/en/services${second ? `/${slug ?? second}` : ""}`;
  }

  if (first === "proyectos") {
    const slug = second ? projectSlugs[second] : undefined;
    return `/en/projects${second ? `/${slug ?? second}` : ""}`;
  }

  const translated = staticRoutes[first];
  if (!translated) return `/en/${segments.join("/")}`;

  const rest = segments.slice(1);
  return `/en/${translated}${rest.length > 0 ? `/${rest.join("/")}` : ""}`;
}

function toPortuguesePath(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const [first, second] = segments;

  if (!first) return "/pt";

  if (first === "servicios") {
    const slug = second ? serviceSlugsPt[second] : undefined;
    return `/pt/servicos${second ? `/${slug ?? second}` : ""}`;
  }

  if (first === "proyectos") {
    const slug = second ? projectSlugsPt[second] : undefined;
    return `/pt/projetos${second ? `/${slug ?? second}` : ""}`;
  }

  const translated = portugueseRoutes[first];
  if (!translated) return `/pt/${segments.join("/")}`;

  const rest = segments.slice(1);
  return `/pt/${translated}${rest.length > 0 ? `/${rest.join("/")}` : ""}`;
}

function portugueseToSpanishPath(pathname: string): string {
  const withoutPrefix = pathname.replace(/^\/pt(?=\/|$)/, "") || "/";
  const segments = withoutPrefix.split("/").filter(Boolean);
  const [first, second] = segments;

  if (!first) return "/";

  if (first === "servicos") {
    const slug = second
      ? Object.entries(serviceSlugsPt).find(([, pt]) => pt === second)?.[0]
      : undefined;
    return `/servicios${second ? `/${slug ?? second}` : ""}`;
  }

  if (first === "projetos") {
    const slug = second
      ? Object.entries(projectSlugsPt).find(([, pt]) => pt === second)?.[0]
      : undefined;
    return `/proyectos${second ? `/${slug ?? second}` : ""}`;
  }

  const translated = portugueseRoutesReverse[first];
  if (!translated) return `/${segments.join("/")}`;

  const rest = segments.slice(1);
  return `/${translated}${rest.length > 0 ? `/${rest.join("/")}` : ""}`;
}

/** Traduce una ruta inglesa (`/en/...`) a su equivalente española. */
function toSpanishPath(pathname: string): string {
  const withoutPrefix = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const segments = withoutPrefix.split("/").filter(Boolean);
  const [first, second] = segments;

  if (!first) return "/";

  if (first === "services") {
    const slug = second
      ? Object.entries(serviceSlugs).find(([, en]) => en === second)?.[0]
      : undefined;
    return `/servicios${second ? `/${slug ?? second}` : ""}`;
  }

  if (first === "projects") {
    const slug = second
      ? Object.entries(projectSlugs).find(([, en]) => en === second)?.[0]
      : undefined;
    return `/proyectos${second ? `/${slug ?? second}` : ""}`;
  }

  const translated = staticRoutesReverse[first];
  if (!translated) return `/${segments.join("/")}`;

  const rest = segments.slice(1);
  return `/${translated}${rest.length > 0 ? `/${rest.join("/")}` : ""}`;
}

/**
 * Devuelve el href localizado para una ruta española canónica.
 *
 * `localeHref("en", "/servicios/desarrollo-web")` → `/en/services/web-development`
 */
export function localeHref(locale: Locale, esPath: string): string {
  const normalized = esPath === "" ? "/" : esPath;

  // Anclas y URLs absolutas no se traducen.
  if (
    normalized.startsWith("#") ||
    normalized.startsWith("mailto:") ||
    normalized.startsWith("tel:") ||
    /^https?:\/\//.test(normalized)
  ) {
    return normalized;
  }

  const [path, query] = splitQuery(normalized);
  const translated =
    locale === "es"
      ? path
      : locale === "en"
        ? toEnglishPath(path)
        : toPortuguesePath(path);

  return `${translated}${query}`;
}

export function isEnglishPath(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

export function isPortuguesePath(pathname: string): boolean {
  return pathname === "/pt" || pathname.startsWith("/pt/");
}

/**
 * Ruta equivalente en el otro idioma. Se usa en el selector del header y
 * provoca una recarga completa entre root layouts (esperado y aceptable).
 */
export function alternateLocaleHref(pathname: string): string {
  const [path, query] = splitQuery(pathname || "/");

  if (isPortuguesePath(path)) {
    return `${portugueseToSpanishPath(path)}${query}`;
  }

  if (isEnglishPath(path)) {
    return `${toSpanishPath(path)}${query}`;
  }

  return `${localeHref("en", path)}${query}`;
}

/** Ruta canónica española para una ruta de cualquier idioma. */
export function canonicalSpanishPath(pathname: string): string {
  const [path, query] = splitQuery(pathname || "/");
  return `${
    isPortuguesePath(path)
      ? portugueseToSpanishPath(path)
      : isEnglishPath(path)
        ? toSpanishPath(path)
        : path
  }${query}`;
}

export const languageNames: Readonly<Record<Locale, string>> = {
  es: "Español",
  en: "English",
  pt: "Português",
};

/**
 * Alternates para metadatos: canonical del idioma actual + `hreflang` de ambos.
 * Recibe siempre la ruta canónica española; las variantes se resuelven acá.
 */
export function languageAlternates(locale: Locale, esPath: string) {
  return {
    canonical: localeHref(locale, esPath),
    languages: {
      es: localeHref("es", esPath),
      en: localeHref("en", esPath),
      pt: localeHref("pt", esPath),
      "x-default": localeHref("es", esPath),
    },
  };
}
