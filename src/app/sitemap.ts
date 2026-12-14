import type { MetadataRoute } from "next";

import { getProyectos } from "@/content/proyectos";
import { getServicios } from "@/content/servicios";
import { getSite } from "@/content/site";
import { localeHref } from "@/lib/i18n";
import { SITEMAP_LAST_MODIFIED } from "@/lib/seo";

type ChangeFrequency = NonNullable<
  MetadataRoute.Sitemap[number]["changeFrequency"]
>;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITEMAP_LAST_MODIFIED);
  const site = getSite("es");

  const absolute = (path: string) =>
    `${site.url}${path === "/" ? "" : path}`;

  const pair = (
    esPath: string,
    priority: number,
    changeFrequency: ChangeFrequency,
  ): MetadataRoute.Sitemap => {
    const esUrl = absolute(esPath);
    const enUrl = absolute(localeHref("en", esPath));
    const ptUrl = absolute(localeHref("pt", esPath));
    const languages = {
      es: esUrl,
      en: enUrl,
      pt: ptUrl,
      "x-default": esUrl,
    };

    return [
      {
        url: esUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages },
      },
      {
        url: enUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages },
      },
      {
        url: ptUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages },
      },
    ];
  };

  return [
    ...pair("/", 1, "monthly"),
    ...["/empresa", "/servicios", "/proyectos", "/metodologia", "/contacto", "/trabaja-con-nosotros", "/pagos"].flatMap(
      (path) => pair(path, 0.8, "monthly"),
    ),
    ...getServicios("es").flatMap((servicio) =>
      pair(`/servicios/${servicio.id}`, 0.7, "monthly"),
    ),
    ...getProyectos("es").flatMap((proyecto) =>
      pair(`/proyectos/${proyecto.slug}`, 0.6, "yearly"),
    ),
    ...pair("/privacidad", 0.3, "yearly"),
    ...pair("/terminos", 0.3, "yearly"),
  ];
}
