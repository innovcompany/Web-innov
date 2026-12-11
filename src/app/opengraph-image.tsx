import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = `${site.legalName} — ${site.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(900px 480px at 12% 0%, rgba(230,198,76,0.20), transparent 60%), radial-gradient(760px 520px at 100% 100%, rgba(201,35,40,0.22), transparent 62%), radial-gradient(620px 420px at 70% 20%, rgba(229,139,53,0.16), transparent 65%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundImage: "linear-gradient(135deg, #E6C64C, #E58B35 55%, #C92328)",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 30,
              letterSpacing: "-0.03em",
              fontWeight: 700,
            }}
          >
            INNOV<span style={{ color: "#E6C64C" }}>.</span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 18,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            innov.company
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 78,
              lineHeight: 1.02,
              letterSpacing: "-0.05em",
              fontWeight: 700,
              maxWidth: 920,
            }}
          >
            <span>Transformamos ideas en</span>
            <span
              style={{
                backgroundImage: "linear-gradient(110deg, #E6C64C, #E58B35, #C92328)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              soluciones tecnológicas.
            </span>
          </div>

          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.62)",
              maxWidth: 820,
            }}
          >
            Desarrollo de software, sistemas a medida e integraciones para
            empresas.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 26,
            fontSize: 19,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>Argentina · Proyectos remotos</span>
          <span style={{ color: "#E6C64C" }}>Desarrollo de software</span>
        </div>
      </div>
    ),
    size,
  );
}
