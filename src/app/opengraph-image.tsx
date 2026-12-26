import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Studio Schedulle — Agendamento e pagamento com split automático";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const mark = await readFile(join(process.cwd(), "public/brand/mark.svg"), "base64");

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
          background: "linear-gradient(135deg, #101513 0%, #0a4a20 100%)",
          color: "#eef3f0",
          fontFamily: "sans-serif",
        }}
      >
        <img
          src={`data:image/svg+xml;base64,${mark}`}
          alt=""
          width={120}
          height={100}
          style={{ marginBottom: 24 }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 40,
            fontWeight: 700,
            color: "#3dd66f",
            letterSpacing: -1,
          }}
        >
          Studio Schedulle
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 980,
          }}
        >
          Agendamento e pagamento com split automático
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 30,
            color: "#9fb0a9",
            maxWidth: 900,
          }}
        >
          Pix e cartão para barbearias, estúdios de pilates, personal
          trainers e profissionais de beleza e bem-estar.
        </div>
      </div>
    ),
    { ...size }
  );
}
