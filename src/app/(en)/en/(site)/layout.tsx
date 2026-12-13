import { SiteShell } from "@/components/layout/site-shell";
import { getLogoUrl } from "@/lib/brand";

export default function SiteLayoutEn({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SiteShell locale="en" logoUrl={getLogoUrl()}>
      {children}
    </SiteShell>
  );
}
