import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14308F",
          borderBottom: "18px solid #E8872A",
          color: "#fff",
          fontSize: 120,
          fontWeight: 800,
        }}
      >
        F
      </div>
    ),
    size,
  );
}
