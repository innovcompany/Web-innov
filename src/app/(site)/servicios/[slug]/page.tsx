import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { ServiceDetail } from "@/components/pages/service-detail";
import { serviceDetails } from "@/content/service-details";
import { servicios } from "@/content/servicios";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicios.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicios.find((item) => item.id === slug);

  if (!service) return { title: "Servicio no encontrado" };

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/servicios/${service.id}` },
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
  const service = servicios.find((item) => item.id === slug);
  const detail = serviceDetails[slug];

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
          serviceJsonLd(service, detail.description),
          faqJsonLd(detail.faqs),
        ]}
      />
      <ServiceDetail service={service} />
    </>
  );
}
