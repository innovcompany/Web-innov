import type { Metadata } from "next";

import { Contact } from "@/components/sections/contact";
import { getServicioOptions } from "@/content/servicios";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contanos qué necesitás y elegí el servicio que mejor describe tu proyecto.",
  alternates: languageAlternates("es", "/contacto"),
};

type ContactPageProps = {
  searchParams: Promise<{ servicio?: string }>;
};

export default async function ContactoPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const serviceOptions = getServicioOptions("es");
  const initialService =
    typeof params.servicio === "string" &&
    serviceOptions.some((option) => option.value === params.servicio)
      ? params.servicio
      : undefined;

  return <Contact initialService={initialService} locale="es" />;
}
