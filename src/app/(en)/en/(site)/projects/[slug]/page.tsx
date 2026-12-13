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
  return getProyectos("en").map((proyecto) => ({ slug: proyecto.slugEn }));
}

export async function generateMetadata({
  params,
}: ProyectoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = getProyecto("en", slug);

  if (!proyecto) {
    return { title: "Project not found" };
  }

  return {
    title: proyecto.title,
    description: proyecto.summary,
    alternates: languageAlternates("en", `/proyectos/${proyecto.slug}`),
    openGraph: {
      title: `${proyecto.title} — INNOV`,
      description: proyecto.summary,
      url: `/en/projects/${proyecto.slugEn}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${proyecto.title} — INNOV`,
      description: proyecto.summary,
    },
  };
}

export default async function ProyectoPageEn({ params }: ProyectoPageProps) {
  const { slug } = await params;
  const proyecto = getProyecto("en", slug);

  if (!proyecto) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/en" },
          { name: "Projects", path: "/en/projects" },
          { name: proyecto.title, path: `/en/projects/${proyecto.slugEn}` },
        ])}
      />
      <ProjectDetail proyecto={proyecto} locale="en" />
    </>
  );
}
