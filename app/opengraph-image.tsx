import { Sigil } from "@/components/Engraving";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.role}`;
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#090909",
          color: "#eeeeee",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Sigil size={200} color="#eee" />

        <div
          style={{
            display: "flex",
            fontSize: 74,
            letterSpacing: "-2px",
            marginTop: 46,
            textAlign: "center",
          }}
        >
          {site.name.toUpperCase()}
        </div>

        <div style={{ background: "#cccccc", height: 1, marginTop: 40, width: 140 }} />

        <div
          style={{
            color: "#aaaaaa",
            display: "flex",
            fontSize: 26,
            letterSpacing: "14px",
            marginTop: 38,
          }}
        >
          {site.role.toUpperCase()}
        </div>
      </div>
    ),
    size,
  );
}
