import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/pages/project-detail";
import { JsonLd } from "@/components/seo/json-ld";
import { getProyecto, getProyectos } from "@/content/proyectos";
import { languageAlternates } from "@/lib/i18n";
import { breadcrumbJsonLd } from "@/lib/seo";

type ProyectoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProyectos("es").map((proyecto) => ({ slug: proyecto.slug }));
}

export async function generateMetadata({
  params,
}: ProyectoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = getProyecto("es", slug);

  if (!proyecto) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: proyecto.title,
    description: proyecto.summary,
    alternates: languageAlternates("es", `/proyectos/${proyecto.slug}`),
    openGraph: {
      title: `${proyecto.title} — INNOV`,
      description: proyecto.summary,
      url: `/proyectos/${proyecto.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${proyecto.title} — INNOV`,
      description: proyecto.summary,
    },
  };
}

export default async function ProyectoPage({ params }: ProyectoPageProps) {
  const { slug } = await params;
  const proyecto = getProyecto("es", slug);

  if (!proyecto) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Proyectos", path: "/proyectos" },
          { name: proyecto.title, path: `/proyectos/${proyecto.slug}` },
        ])}
      />
      <ProjectDetail proyecto={proyecto} locale="es" />
    </>
  );
}
