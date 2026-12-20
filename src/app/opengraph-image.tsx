import { ImageResponse } from "next/og";

export const alt = "FANGA GROUP – Bâtiment & Travaux Publics à Abidjan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** Image de partage (Open Graph) générée au build. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 70,
          background: "linear-gradient(135deg,#14308F 0%,#0B1B4D 100%)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", height: 16, width: 260, background: "#F5C400" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800 }}>
            FANGA&nbsp;<span style={{ color: "#E8872A" }}>GROUP</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 8, color: "#DBEAFE" }}>Bâtiment & Travaux Publics</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 36 }}>
            Construction · Génie civil · Rénovation · Abidjan
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#F5A25A" }}>Cocody Angré — Devis détaillé en FCFA</div>
      </div>
    ),
    size,
  );
}
