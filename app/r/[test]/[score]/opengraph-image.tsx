import { ImageResponse } from "next/og";
import { getRating, parseShare } from "@/lib/share";

export const alt = "TestYourMouse result";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ test: string; score: string }> }) {
  const { test, score } = await params;
  const result = parseShare(test, score);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0f 0%, #12121a 100%)",
          borderTop: "6px solid #0dcaf0",
          borderBottom: "6px solid #a855f7",
        }}
      >
        <p style={{ fontSize: 40, color: "#8b949e", margin: 0 }}>{result ? result.config.name : "TestYourMouse"}</p>
        {result && (
          <div style={{ display: "flex", alignItems: "baseline", margin: "20px 0" }}>
            <span style={{ fontSize: 200, fontWeight: "bold", color: "#0dcaf0" }}>{result.score}</span>
            <span style={{ fontSize: 72, color: "#a855f7", marginLeft: 24 }}>{result.config.unit}</span>
          </div>
        )}
        {result && <p style={{ fontSize: 40, color: "#e6edf3", margin: 0 }}>{getRating(result.test, result.score)}</p>}
        <p style={{ fontSize: 32, color: "#6e7681", marginTop: 48 }}>Can you beat it? testyourmouse.com</p>
      </div>
    ),
    { ...size }
  );
}
