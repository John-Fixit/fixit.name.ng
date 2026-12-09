import { ImageResponse } from "next/og";
import { site, siteUrl } from "@/data/site";

export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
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
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 85% 10%, rgba(108,99,255,0.45), transparent 45%), #0A0A0F",
          color: "#F0F0F5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#10b981",
            }}
          />
          <span style={{ fontSize: 26, color: "#a7f3d0" }}>
            {site.availability} · {site.workPreference}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 96, fontWeight: 800, letterSpacing: -3 }}>
            {site.name}
          </span>
          <span style={{ fontSize: 52, fontWeight: 700, color: "#6C63FF" }}>
            {site.title}
          </span>
          <span style={{ marginTop: 20, fontSize: 32, color: "#8B8B9E" }}>
            {site.stackLine} · {site.location}
          </span>
        </div>

        <span style={{ fontSize: 28, color: "#8B8B9E" }}>
          {siteUrl.replace(/^https?:\/\//, "")}
        </span>
      </div>
    ),
    size
  );
}
