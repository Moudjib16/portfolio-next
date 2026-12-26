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
          backgroundColor: "#191724",
          backgroundImage:
            "linear-gradient(to right, rgba(144,140,170,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(144,140,170,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#E0DEF4",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "2px solid #403D52",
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
                backgroundColor: "#1F1D2E",
                border: "1.5px solid #C4A7E7",
                fontFamily: "monospace",
                fontSize: 22,
                fontWeight: 700,
                color: "#C4A7E7",
              }}
            >
              {profile.monogram}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "#1F1D2E",
                border: "1px solid #403D52",
                borderRadius: 8,
                padding: "8px 16px",
                fontFamily: "monospace",
                fontSize: 20,
                color: "#908CAA",
              }}
            >
              <span style={{ color: "#9CCFD8" }}>●</span>
              <span style={{ color: "#E0DEF4" }}>STATUS: AVAILABLE</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 19,
              color: "#908CAA",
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
              color: "#C4A7E7",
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
              color: "#E0DEF4",
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 27, color: "#908CAA", maxWidth: 960, lineHeight: 1.4 }}>
            Network defense, Linux infrastructure, TLS/PKI, Go networking tools, and reliable production systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #403D52",
            paddingTop: 24,
            fontFamily: "monospace",
            fontSize: 21,
          }}
        >
          <span style={{ color: "#908CAA" }}>github.com/Moudjib16</span>
          <span
            style={{
              backgroundColor: "#C4A7E7",
              color: "#191724",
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
