import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetail } from "@/components/pages/service-detail";
import { JsonLd } from "@/components/seo/json-ld";
import { getServiceDetail } from "@/content/service-details";
import { getServicioBySlug, getServicios } from "@/content/servicios";
import { languageAlternates } from "@/lib/i18n";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getServicios("es").map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicioBySlug("es", slug);

  if (!service) return { title: "Servicio no encontrado" };

  return {
    title: service.title,
    description: service.description,
    alternates: languageAlternates("es", `/servicios/${service.id}`),
    openGraph: {
      title: `${service.title} — INNOV.company`,
      description: service.description,
      url: `/servicios/${service.id}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} — INNOV.company`,
      description: service.description,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServicioBySlug("es", slug);
  const detail = service ? getServiceDetail("es", service.id) : undefined;

  if (!service || !detail) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
            { name: service.title, path: `/servicios/${service.id}` },
          ]),
          serviceJsonLd("es", service, detail.description),
          faqJsonLd(detail.faqs),
        ]}
      />
      <ServiceDetail service={service} locale="es" />
    </>
  );
}
