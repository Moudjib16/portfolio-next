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
          backgroundColor: "#0B0F14",
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#F1F5F9",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "2px solid #1E293B",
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
                borderRadius: 10,
                backgroundColor: "#111720",
                border: "1.5px solid #22D3EE",
                fontFamily: "monospace",
                fontSize: 22,
                fontWeight: 700,
                color: "#22D3EE",
              }}
            >
              {profile.monogram}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "#111720",
                border: "1px solid #1E293B",
                borderRadius: 8,
                padding: "8px 16px",
                fontFamily: "monospace",
                fontSize: 20,
                color: "#94A3B8",
              }}
            >
              <span style={{ color: "#34D399" }}>●</span>
              <span style={{ color: "#F1F5F9" }}>STATUS: AVAILABLE</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 19,
              color: "#94A3B8",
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
              color: "#22D3EE",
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
              color: "#F1F5F9",
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 27, color: "#94A3B8", maxWidth: 960, lineHeight: 1.4 }}>
            Network defense, Linux infrastructure, TLS/PKI, Go networking tools, and reliable production systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1E293B",
            paddingTop: 24,
            fontFamily: "monospace",
            fontSize: 21,
          }}
        >
          <span style={{ color: "#94A3B8" }}>github.com/Moudjib16</span>
          <span
            style={{
              backgroundColor: "#22D3EE",
              color: "#06121A",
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
