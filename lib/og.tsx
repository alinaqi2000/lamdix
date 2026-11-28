import { ImageResponse } from "next/og";

// Shared design for per-route opengraph-image.tsx files: ink background,
// teal accent, eyebrow + page title + λ wordmark. No external font fetching —
// ImageResponse's bundled Inter is used.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const INK = "#070b0d";
const PAPER = "#f4f1ea";
const TEAL = "#26c9bb";
const MUTED = "rgba(244, 241, 234, 0.55)";

export function ogImage(eyebrow: string, title: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px 64px",
          background: INK,
          color: PAPER,
          position: "relative",
          fontFamily: "Inter",
        }}
      >
        {/* soft teal glow, top right */}
        <div
          style={{
            position: "absolute",
            top: -300,
            right: -220,
            width: 760,
            height: 760,
            borderRadius: "50%",
            background:
              "radial-gradient(closest-side, rgba(38, 201, 187, 0.28), rgba(38, 201, 187, 0.08) 55%, rgba(38, 201, 187, 0))",
          }}
        />
        {/* faint second glow, bottom left */}
        <div
          style={{
            position: "absolute",
            bottom: -340,
            left: -260,
            width: 680,
            height: 680,
            borderRadius: "50%",
            background:
              "radial-gradient(closest-side, rgba(38, 201, 187, 0.12), rgba(38, 201, 187, 0))",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 64, height: 6, background: TEAL, borderRadius: 3 }} />
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: TEAL,
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 62,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            maxWidth: 1040,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 44, fontWeight: 700, color: TEAL, lineHeight: 1 }}>λ</div>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.04em" }}>Lamdix</div>
          </div>
          <div style={{ fontSize: 24, color: MUTED }}>lamdix.com</div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
