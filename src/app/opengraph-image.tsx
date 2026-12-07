import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once at module scope: the fonts do not depend on the request.
const fontsDir = join(process.cwd(), "src/assets/fonts");
const extraBold = readFile(join(fontsDir, "ArchivoSemiCondensed-ExtraBold.ttf"));
const semiBold = readFile(join(fontsDir, "ArchivoSemiCondensed-SemiBold.ttf"));

export default async function OpengraphImage() {
  const [heavy, medium] = await Promise.all([extraBold, semiBold]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f2f5f1",
          color: "#141e33",
          padding: "64px 72px",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, fontWeight: 800 }}>
          <span>Lawyer</span>
          <span
            style={{
              marginLeft: 10,
              padding: "2px 10px 0",
              border: "4px solid #5a3db0",
              borderRadius: 6,
              color: "#5a3db0",
            }}
          >
            CR
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.02, letterSpacing: -1 }}>
            Find a lawyer in Costa Rica.
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -1,
              color: "#5a3db0",
            }}
          >
            Check them before you hire.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "3px solid #5a3db0",
            paddingTop: 24,
            fontSize: 32,
            fontWeight: 600,
            color: "#4a5665",
          }}
        >
          <span>A directory of law firms, each listing checked and dated</span>
          <span>{siteConfig.domain}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: heavy, weight: 800, style: "normal" },
        { name: "Archivo", data: medium, weight: 600, style: "normal" },
      ],
    },
  );
}
