import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { contact, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Términos de uso",
  description:
    "Condiciones de uso del sitio de INNOV.company, alcance de la información publicada y propiedad intelectual.",
  alternates: { canonical: "/terminos" },
};

export default function TerminosPage() {
  return (
    <article className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[24rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,35,40,0.09),transparent_65%)] blur-3xl"
      />

      <div className="shell relative max-w-3xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-dim uppercase transition-colors hover:text-paper"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          Volver al inicio
        </Link>

        <h1 className="mt-8 text-[clamp(2.2rem,5vw,3.4rem)] leading-tight font-semibold tracking-[-0.04em]">
          Términos de uso
        </h1>
        <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
          Última actualización: diciembre de 2026
        </p>

        <div className="prose-legal mt-10">
          <p>
            Estos términos regulan el uso del sitio de {site.legalName}. Al
            navegarlo, aceptás las condiciones descritas. Si no estás de acuerdo,
            te pedimos que no utilices el sitio.
          </p>

          <h2>1. Objeto</h2>
          <p>
            El sitio presenta información sobre los servicios de desarrollo de
            software, sistemas, automatizaciones, integraciones y consultoría que
            ofrece {site.legalName}, y permite enviar consultas a través de un
            formulario.
          </p>

          <h2>2. Uso permitido</h2>
          <p>
            Te comprometés a utilizar el sitio de forma lícita y a no realizar
            acciones que puedan dañar su funcionamiento, interferir con otros
            usuarios o intentar acceder sin autorización a áreas restringidas.
          </p>

          <h2>3. Información publicada</h2>
          <p>
            El contenido tiene carácter informativo y no constituye una oferta
            vinculante. Los proyectos del Laboratorio INNOV son demostraciones
            propias con datos ficticios; no representan clientes ni resultados
            reales. Cualquier propuesta comercial se formaliza por separado.
          </p>

          <h2>4. Propiedad intelectual</h2>
          <p>
            La marca, los textos, el diseño, el código y los elementos gráficos
            del sitio pertenecen a {site.legalName} o se utilizan con autorización.
            No se permite su reproducción total o parcial sin consentimiento
            previo, salvo los usos permitidos por la ley.
          </p>

          <h2>5. Enlaces externos</h2>
          <p>
            El sitio puede incluir enlaces a plataformas de terceros. No somos
            responsables por su contenido, disponibilidad o políticas de
            privacidad.
          </p>

          <h2>6. Disponibilidad</h2>
          <p>
            Procuramos mantener el sitio disponible y actualizado, pero no
            garantizamos la ausencia de interrupciones, errores o
            indisponibilidades técnicas.
          </p>

          <h2>7. Limitación de responsabilidad</h2>
          <p>
            En la medida permitida por la ley, {site.legalName} no será
            responsable por daños derivados del uso del sitio o de la
            imposibilidad de utilizarlo. Esta limitación no afecta derechos
            irrenunciables de los consumidores.
          </p>

          <h2>8. Modificaciones</h2>
          <p>
            Podemos actualizar estos términos en cualquier momento. La versión
            vigente es la publicada en esta página, con su fecha de actualización.
          </p>

          <h2>9. Contacto y legislación aplicable</h2>
          <p>
            Para consultas sobre estos términos podés escribir a{" "}
            {contact.email ? (
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            ) : (
              "nuestro canal de contacto"
            )}
            . La interpretación de estos términos se rige por la legislación de
            la República Argentina.
          </p>

          <p>
            Este documento es una base informativa y no reemplaza el asesoramiento
            legal específico. Antes de publicar el sitio de forma definitiva, se
            recomienda su revisión por un profesional del derecho.
          </p>
        </div>
      </div>
    </article>
  );
}
