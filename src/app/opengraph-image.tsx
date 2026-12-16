import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Security, Network Infrastructure & Systems`;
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
          backgroundColor: "#151513",
          color: "#F5F4EE",
          padding: "56px 64px",
          fontFamily: "monospace",
          border: "2px solid #31312E",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              backgroundColor: "#292927",
              border: "1px solid #31312E",
              borderRadius: 8,
              padding: "8px 16px",
              fontSize: 22,
              color: "#F5F4EE",
            }}
          >
            <span style={{ color: "#D97757" }}>●</span>
            <span>cwd: {profile.identity.cwd}</span>
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#B1AFA6" }}>
            {profile.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#B1AFA6", maxWidth: 960, lineHeight: 1.4 }}>
            Security, network infrastructure, Linux hosting, and reliable systems engineering.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #31312E",
            paddingTop: 24,
            fontSize: 22,
          }}
        >
          <span style={{ color: "#B1AFA6" }}>github.com/Moudjib16</span>
          <span
            style={{
              backgroundColor: "#D97757",
              color: "#151513",
              padding: "6px 14px",
              borderRadius: 6,
              fontWeight: 700,
            }}
          >
            /projects · /labs
          </span>
        </div>
      </div>
    ),
    size,
  );
}
