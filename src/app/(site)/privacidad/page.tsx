import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { contact, site } from "@/content/site";
import { PRIVACY_POLICY_VERSION } from "@/lib/consultas/consentimiento";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo INNOV.company recopila, utiliza y protege los datos que recibimos a través de este sitio.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <article className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[24rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(230,198,76,0.08),transparent_65%)] blur-3xl"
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
          Política de privacidad
        </h1>
        <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
          Última actualización: diciembre de 2026 · Versión{" "}
          {PRIVACY_POLICY_VERSION}
        </p>

        <div className="prose-legal mt-10">
          <p>
            Esta política describe cómo {site.legalName} trata los datos personales
            que se envían a través de este sitio. Al utilizar el formulario de
            contacto aceptás las prácticas que se describen a continuación.
          </p>

          <h2>1. Datos que recopilamos</h2>
          <p>Cuando completás el formulario de contacto, recibimos:</p>
          <ul>
            <li>Nombre y apellido.</li>
            <li>Empresa (opcional).</li>
            <li>Email.</li>
            <li>Teléfono (opcional).</li>
            <li>Servicio de interés y descripción del proyecto.</li>
          </ul>
          <p>
            Registramos que aceptaste esta política, la fecha y hora del
            consentimiento, su versión y la referencia a esta página.
          </p>
          <p>
            También registramos datos técnicos mínimos asociados al envío, como
            la fecha y hora, el agente de usuario y un hash de la dirección IP
            (no la IP en texto plano). Estos datos se utilizan exclusivamente
            para seguridad y prevención de abuso.
          </p>

          <h2>2. Finalidad del tratamiento</h2>
          <p>
            Utilizamos los datos para responder tu consulta, evaluar la
            viabilidad del proyecto y mantener la comunicación comercial
            derivada. No utilizamos la información para envíos masivos ni para
            perfilado publicitario.
          </p>

          <h2>3. Conservación</h2>
          <p>
            Conservamos las consultas durante el tiempo necesario para atender
            el contacto y la eventual relación comercial, o hasta que solicites
            su eliminación. Los registros técnicos de seguridad se conservan por
            períodos acotados.
          </p>

          <h2>4. Cesión a terceros</h2>
          <p>
            No vendemos ni cedemos datos personales a terceros con fines
            comerciales. Podemos utilizar proveedores de infraestructura o
            servicios de correo que actúen por cuenta propia y con obligaciones
            de confidencialidad, únicamente para operar el sitio y responder
            consultas.
          </p>

          <h2>5. Cookies</h2>
          <p>
            Este sitio no utiliza cookies de seguimiento publicitario ni
            herramientas de analítica de terceros. Sólo se utilizan cookies
            técnicas indispensables para el funcionamiento del panel
            administrativo, accesible únicamente al equipo autorizado.
          </p>

          <h2>6. Seguridad</h2>
          <p>
            Aplicamos medidas razonables para proteger la información: validación
            de datos en cliente y servidor, acceso restringido al panel de
            consultas, conexiones cifradas en producción y limitación de envíos
            para prevenir abusos.
          </p>

          <h2>7. Tus derechos</h2>
          <p>
            Podés solicitar el acceso, la rectificación o la eliminación de tus
            datos, así como oponerte a su tratamiento, escribiendo a{" "}
            {contact.email ? (
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            ) : (
              "nuestro canal de contacto"
            )}
            . Responderemos en un plazo razonable.
          </p>

          <h2>8. Cambios</h2>
          <p>
            Podemos actualizar esta política para reflejar cambios en el sitio o
            en la normativa aplicable. La fecha de la última actualización se
            indica al inicio de esta página.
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
