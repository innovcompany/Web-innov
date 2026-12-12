import { Footer } from "@/components/layout/footer";
import { BrandWatermark } from "@/components/layout/brand-watermark";
import { Header } from "@/components/layout/header";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { PointerSpotlight } from "@/components/motion/pointer-spotlight";
import { getLogoUrl } from "@/lib/brand";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const logoUrl = getLogoUrl();

  return (
    <div className="relative flex min-h-dvh flex-col">
      <ScrollProgress />
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <PointerSpotlight />
      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-[5] opacity-[0.04] mix-blend-soft-light"
      />
      <BrandWatermark />

      <Header logoUrl={logoUrl} />

      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer logoUrl={logoUrl} />
      <WhatsAppFab />
    </div>
  );
}
