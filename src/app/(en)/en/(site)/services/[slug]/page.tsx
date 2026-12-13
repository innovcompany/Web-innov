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
  return getServicios("en").map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicioBySlug("en", slug);

  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.description,
    alternates: languageAlternates("en", `/servicios/${service.id}`),
    openGraph: {
      title: `${service.title} — INNOV.company`,
      description: service.description,
      url: `/en/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} — INNOV.company`,
      description: service.description,
    },
  };
}

export default async function ServicePageEn({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServicioBySlug("en", slug);
  const detail = service ? getServiceDetail("en", service.id) : undefined;

  if (!service || !detail) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Services", path: "/en/services" },
            { name: service.title, path: `/en/services/${service.slug}` },
          ]),
          serviceJsonLd("en", service, detail.description),
          faqJsonLd(detail.faqs),
        ]}
      />
      <ServiceDetail service={service} locale="en" />
    </>
  );
}
