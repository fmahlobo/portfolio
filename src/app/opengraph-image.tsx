import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.title}`;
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
          justifyContent: "center",
          padding: "80px",
          background: "#FAF8F2",
          color: "#1B1915",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            color: "#4C5E39",
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          {site.title} · {site.location}
        </div>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05, fontWeight: 600, maxWidth: 950 }}>
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            width: 120,
            height: 6,
            background: "#4C5E39",
          }}
        />
        <div style={{ display: "flex", fontSize: 30, marginTop: 32, color: "#554F45", maxWidth: 900 }}>
          Practical intelligent systems — private LLMs · data · web/desktop.
        </div>
        <div style={{ display: "flex", fontSize: 24, marginTop: 18, color: "#6F6A5F" }}>{site.email}</div>
      </div>
    ),
    { ...size },
  );
}
