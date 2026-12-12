import type { Metadata } from "next";

import { Contact } from "@/components/sections/contact";
import { servicioOptions } from "@/content/servicios";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contanos qué necesitás y elegí el servicio que mejor describe tu proyecto.",
  alternates: { canonical: "/contacto" },
};

type ContactPageProps = {
  searchParams: Promise<{ servicio?: string }>;
};

export default async function ContactoPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService =
    typeof params.servicio === "string" &&
    servicioOptions.some((option) => option.value === params.servicio)
      ? params.servicio
      : undefined;

  return <Contact initialService={initialService} />;
}
