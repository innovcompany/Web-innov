import type { Metadata } from "next";

import { Contact } from "@/components/sections/contact";
import { getServicioOptions } from "@/content/servicios";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you need and choose the service that best describes your project.",
  alternates: languageAlternates("en", "/contacto"),
};

type ContactPageProps = {
  searchParams: Promise<{ servicio?: string }>;
};

export default async function ContactPageEn({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const serviceOptions = getServicioOptions("en");
  const initialService =
    typeof params.servicio === "string" &&
    serviceOptions.some((option) => option.value === params.servicio)
      ? params.servicio
      : undefined;

  return <Contact initialService={initialService} locale="en" />;
}
