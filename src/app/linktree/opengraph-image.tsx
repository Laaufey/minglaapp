import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} — Linktree`;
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
          background: "#2b2420",
          color: "#f6efe4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            background: "#241e17",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 12, height: 44, borderRadius: 6, background: "#f1849e" }} />
            <div
              style={{
                width: 12,
                height: 44,
                borderRadius: 6,
                background: "#9acde7",
              }}
            />
          </div>
        </div>
        <div style={{ marginTop: 32, fontSize: 44, fontWeight: 600 }}>
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 12, fontSize: 26, color: "#d6c9b8" }}>
          All our links, in one place
        </div>
      </div>
    ),
    { ...size },
  );
}
