import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — Full-Stack, Mobile & AI Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0E1B3D",
          backgroundImage:
            "linear-gradient(125deg, #0E1B3D 0%, #1F4688 65%, #2A5BB0 100%)",
          color: "#F5F7FA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-start",
            padding: "8px 20px",
            borderRadius: "9999px",
            border: "1px solid rgba(143, 177, 234, 0.35)",
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            color: "#FFFFFF",
            fontSize: 22,
            letterSpacing: "0.02em",
          }}
        >
          {site.location}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.4,
              color: "rgba(255, 255, 255, 0.85)",
              maxWidth: 960,
            }}
          >
            {site.positioning}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(143, 177, 234, 0.3)",
            paddingTop: 24,
            fontSize: 22,
            color: "#61AFEF",
          }}
        >
          <span>Web · Mobile · AI & LLM Solutions</span>
          <span style={{ color: "#F5F7FA" }}>{site.email}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
