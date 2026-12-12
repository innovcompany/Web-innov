import type { MetadataRoute } from "next";

import { proyectos } from "@/content/proyectos";
import { servicios } from "@/content/servicios";
import { site } from "@/content/site";
import { SITEMAP_LAST_MODIFIED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITEMAP_LAST_MODIFIED);

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...[
      "empresa",
      "servicios",
      "proyectos",
      "metodologia",
      "contacto",
      "trabaja-con-nosotros",
    ].map((pathname) => ({
      url: `${site.url}/${pathname}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...servicios.map((servicio) => ({
      url: `${site.url}/servicios/${servicio.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...proyectos.map((proyecto) => ({
      url: `${site.url}/proyectos/${proyecto.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    {
      url: `${site.url}/privacidad`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/terminos`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
