import { ImageResponse } from "next/og";

// Shared OG / Twitter social card — rendered to a static PNG at build time.
// Kept deliberately close to the "Ferrous Logic" spec-sheet aesthetic:
// paper ground, hairline coil motif, mono labels, one ember accent.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#F7F5EE";
const INK = "#14181F";
const STEEL = "#687483";
const HAIRLINE = "#D0CCC1";
const INDIGO = "#5B5EF0";
const EMBER = "#D67656";

// One concentric ring of the coil motif.
function Ring({ d, color, width = 1, opacity = 1 }: { d: number; color: string; width?: number; opacity?: number }) {
  return (
    <div
      style={{
        position: "absolute",
        width: d,
        height: d,
        borderRadius: d,
        border: `${width}px solid ${color}`,
        opacity,
        display: "flex",
      }}
    />
  );
}

export function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
          color: INK,
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        {/* hairline frame */}
        <div
          style={{
            position: "absolute",
            inset: 40,
            border: `1px solid ${HAIRLINE}`,
            display: "flex",
          }}
        />

        {/* left column — text */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "96px 0 96px 96px",
            width: 720,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: STEEL,
              display: "flex",
            }}
          >
            01 / AI-NATIVE OS · STEEL
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 120,
                fontWeight: 700,
                letterSpacing: -2,
                lineHeight: 1,
                display: "flex",
              }}
            >
              ARECA 360
            </div>
            <div
              style={{
                fontSize: 32,
                lineHeight: 1.3,
                marginTop: 24,
                color: INK,
                maxWidth: 620,
                display: "flex",
              }}
            >
              One Claude layer — documents, agents,
              and credit decisions.
            </div>
          </div>

          <div
            style={{
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: STEEL,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div style={{ width: 40, height: 2, background: EMBER, display: "flex" }} />
            360.arecasteel.com
          </div>
        </div>

        {/* right column — coil cross-section motif */}
        <div
          style={{
            position: "absolute",
            right: 96,
            top: 0,
            bottom: 0,
            width: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ring d={300} color={INDIGO} width={2} opacity={0.9} />
          <Ring d={248} color={STEEL} opacity={0.5} />
          <Ring d={198} color={HAIRLINE} />
          <Ring d={150} color={HAIRLINE} opacity={0.8} />
          <Ring d={104} color={HAIRLINE} opacity={0.6} />
          <Ring d={64} color={INK} width={2} />
          {/* crosshair */}
          <div style={{ position: "absolute", width: 2, height: 120, background: INK, display: "flex" }} />
          <div style={{ position: "absolute", width: 120, height: 2, background: INK, display: "flex" }} />
          <Ring d={12} color={EMBER} width={6} />
        </div>
      </div>
    ),
    { ...size }
  );
}
