import { SiteShell } from "@/components/layout/site-shell";
import { getLogoUrl } from "@/lib/brand";

export default function SiteLayoutEs({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SiteShell locale="es" logoUrl={getLogoUrl()}>
      {children}
    </SiteShell>
  );
}
