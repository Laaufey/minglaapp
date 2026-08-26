import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} — Links`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f172a",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            background: "#0b1120",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 12, height: 44, borderRadius: 6, background: "#2dd4bf" }} />
            <div
              style={{
                width: 12,
                height: 44,
                borderRadius: 6,
                background: "#2dd4bf",
                opacity: 0.55,
              }}
            />
          </div>
        </div>
        <div style={{ marginTop: 32, fontSize: 44, fontWeight: 600 }}>
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 12, fontSize: 26, color: "#94a3b8" }}>
          All our links, in one place
        </div>
      </div>
    ),
    { ...size },
  );
}
