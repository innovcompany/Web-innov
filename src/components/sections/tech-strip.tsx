import { TechMarquee } from "@/components/visual/tech-marquee";
import { getTecnologias } from "@/content/tecnologias";
import type { Locale } from "@/lib/i18n";

const label = {
  es: "Trabajamos con tecnología actual",
  en: "We work with current technology",
  pt: "Trabalhamos com tecnologia atual",
} as const;

export function TechStrip({ locale }: { locale: Locale }) {
  return (
    <section aria-label={label[locale]} className="border-t border-line py-10">
      <p className="mono-label text-center">{label[locale]}</p>
      <div className="shell mt-4">
        <TechMarquee items={getTecnologias(locale)} locale={locale} />
      </div>
    </section>
  );
}
