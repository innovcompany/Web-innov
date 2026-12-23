import { MessageCircle } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { whatsappHref } from "@/content/site";

/** Video de presentación. Solo existe en español, por eso se usa en la portada ES. */
export function HomeVideo() {
  const whatsapp = whatsappHref("es");

  return (
    <section
      id="video"
      aria-labelledby="video-title"
      className="relative border-t border-line py-20 sm:py-28"
    >
      <div className="shell">
        <Reveal>
          <p className="mono-label">Conocé INNOV</p>
          <h2
            id="video-title"
            className="display-title mt-4 text-[clamp(2rem,3.4vw,3.4rem)]"
          >
            ¿Cuánto tiempo pierde <span className="text-gradient">tu negocio?</span>
          </h2>

          <video
            controls
            playsInline
            preload="none"
            poster="/video/innov-presentacion-poster.jpg"
            aria-labelledby="video-title"
            className="mx-auto mt-10 aspect-video w-full max-w-5xl rounded-2xl border border-line bg-black"
          >
            <source src="/video/innov-presentacion.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="/video/innov-presentacion.es.vtt"
              srcLang="es"
              label="Español"
            />
            Tu navegador no puede reproducir este video.
          </video>

          {whatsapp ? (
            <div className="mt-8 flex justify-center">
              <ButtonLink href={whatsapp} target="_blank" rel="noopener noreferrer">
                Contanos tu proyecto por WhatsApp
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
