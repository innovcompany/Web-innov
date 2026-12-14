import { SiteShell } from "@/components/layout/site-shell";
import { getLogoUrl } from "@/lib/brand";

export default function PortugueseSiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SiteShell locale="pt" logoUrl={getLogoUrl()}>
      {children}
    </SiteShell>
  );
}
