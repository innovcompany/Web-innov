import { BrandWatermark } from "@/components/layout/brand-watermark";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { PointerSpotlight } from "@/components/motion/pointer-spotlight";
import { getUi } from "@/content/ui";
import { type Locale } from "@/lib/i18n";

type SiteShellProps = {
  locale: Locale;
  logoUrl: string | null;
  children: React.ReactNode;
};

export function SiteShell({ locale, logoUrl, children }: SiteShellProps) {
  const ui = getUi(locale);

  return (
    <div className="relative flex min-h-dvh flex-col">
      <ScrollProgress />
      <a href="#contenido" className="skip-link">
        {ui.skip}
      </a>

      <PointerSpotlight />
      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-[5] opacity-[0.04] mix-blend-soft-light"
      />
      <BrandWatermark />

      <Header logoUrl={logoUrl} locale={locale} />

      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer logoUrl={logoUrl} locale={locale} />
      <WhatsAppFab locale={locale} />
    </div>
  );
}
