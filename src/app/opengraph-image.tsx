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
          backgroundColor: "#1a1b26",
          backgroundImage:
            "linear-gradient(to right, rgba(122,162,247,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(122,162,247,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#c0caf5",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "3px solid #7aa2f7",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: 6,
                backgroundColor: "#13141c",
                border: "2px solid #7aa2f7",
                fontFamily: "monospace",
                fontSize: 22,
                fontWeight: 700,
                color: "#7aa2f7",
              }}
            >
              {profile.monogram}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "#13141c",
                border: "1px solid #414868",
                borderRadius: 6,
                padding: "8px 16px",
                fontFamily: "monospace",
                fontSize: 20,
                color: "#a9b1d6",
              }}
            >
              <span style={{ color: "#9ece6a" }}>●</span>
              <span style={{ color: "#c0caf5" }}>moudjib@omarchy</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 19,
              color: "#a9b1d6",
            }}
          >
            {profile.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 18,
              letterSpacing: "0.14em",
              color: "#7aa2f7",
              textTransform: "uppercase",
            }}
          >
            SYSTEMS · SECURITY · CLOUD · NETWORK INFRASTRUCTURE
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#c0caf5",
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 27, color: "#a9b1d6", maxWidth: 960, lineHeight: 1.4 }}>
            Network defense, Linux infrastructure, TLS/PKI, Go networking tools, and reliable production systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #414868",
            paddingTop: 24,
            fontFamily: "monospace",
            fontSize: 21,
          }}
        >
          <span style={{ color: "#a9b1d6" }}>github.com/Moudjib16</span>
          <span
            style={{
              backgroundColor: "#7aa2f7",
              color: "#13141c",
              padding: "6px 16px",
              borderRadius: 6,
              fontWeight: 700,
            }}
          >
            /projects · /labs · /skills
          </span>
        </div>
      </div>
    ),
    size,
  );
}
