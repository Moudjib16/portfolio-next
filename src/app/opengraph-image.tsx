import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Security, networks, ML, full-stack web & Android`;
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
          backgroundColor: "#e7e9e3",
          color: "#18202e",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "12px solid #18202e",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              backgroundColor: "#f1d417",
              color: "#18202e",
              padding: "6px 14px",
              fontSize: 24,
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            {`${profile.initials}/`}
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#535c6b", fontFamily: "monospace" }}>
            Constantine, Algeria · ESTIN 2027
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 82, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#535c6b", maxWidth: 960, lineHeight: 1.35 }}>
            Networks and security, full-stack web apps, machine learning, and offline-first Android.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #18202e",
            paddingTop: 24,
            fontSize: 22,
            fontFamily: "monospace",
          }}
        >
          <span>github.com/Moudjib16</span>
          <span
            style={{
              backgroundColor: "#f1d417",
              color: "#18202e",
              padding: "4px 12px",
              fontWeight: 700,
            }}
          >
            portfolio-moudjib16.vercel.app
          </span>
        </div>
      </div>
    ),
    size,
  );
}
