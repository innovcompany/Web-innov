import type { Metadata, Viewport } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { rootMetadata } from "@/lib/metadata";

import "../globals.css";

export const metadata: Metadata = rootMetadata("pt");

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayoutPt({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className="bg-ink">
      <body className="min-h-dvh bg-ink font-sans text-paper antialiased">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={[organizationJsonLd("pt"), websiteJsonLd("pt")]} />
        {children}
      </body>
    </html>
  );
}
