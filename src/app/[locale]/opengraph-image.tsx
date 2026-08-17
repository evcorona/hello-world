import { ImageResponse } from "next/og";

export const alt = "Elda Corona — Senior Frontend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px",
          background: "linear-gradient(135deg, #1E1B2E 0%, #2A2520 50%, #3A6359 100%)",
          color: "#F5EFE6",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "#4A7C72",
              border: "4px solid #E8D5B5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
            }}
          >
            👩‍💻
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "48px", fontWeight: 700, color: "#FFD97D" }}>
              Elda Veronica Corona
            </span>
            <span style={{ fontSize: "28px", color: "#7CB09A", marginTop: "8px" }}>
              Senior Frontend Engineer
            </span>
          </div>
        </div>
        <p style={{ fontSize: "24px", lineHeight: 1.5, maxWidth: "900px", color: "#E8D5B5" }}>
          Interactive pixel-art portfolio · React · Next.js · TypeScript
        </p>
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "40px",
          }}
        >
          {["React", "Next.js", "TypeScript", "Node.js"].map((skill) => (
            <span
              key={skill}
              style={{
                padding: "8px 16px",
                background: "rgba(124, 176, 154, 0.25)",
                border: "2px solid #7CB09A",
                fontSize: "18px",
                color: "#F5EFE6",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
