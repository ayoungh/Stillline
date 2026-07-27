import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(180deg, #173f78 0%, #8cb7e4 50%, #ffd7aa 100%)",
          color: "#07172f",
          padding: "70px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "360px 0 0",
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(255,255,255,.5), #2f71ae)",
            clipPath:
              "polygon(0 35%, 16% 20%, 34% 47%, 53% 28%, 70% 50%, 86% 17%, 100% 38%, 100% 100%, 0 100%)",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: "8px",
            marginBottom: "28px",
          }}
        >
          STILL·LINE
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 82,
            fontWeight: 800,
            letterSpacing: "-5px",
            textAlign: "center",
          }}
        >
          Own your attention.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            marginTop: "24px",
            color: "#17345c",
          }}
        >
          Open-source Next.js landing page template
        </div>
      </div>
    ),
    size,
  );
}
