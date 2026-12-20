import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** Favicon généré : « F » blanc sur bleu royal, accent orange. */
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
          background: "#1E44C8",
          borderBottom: "8px solid #E8872A",
          color: "#fff",
          fontSize: 44,
          fontWeight: 800,
        }}
      >
        F
      </div>
    ),
    size,
  );
}
