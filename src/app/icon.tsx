import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#241e1a",
          borderRadius: "50%",
          color: "#e9c3b3",
          fontSize: 30,
          fontWeight: 600,
          fontFamily: "Georgia, serif",
          letterSpacing: "-1px",
        }}
      >
        IB
      </div>
    ),
    { ...size }
  );
}
