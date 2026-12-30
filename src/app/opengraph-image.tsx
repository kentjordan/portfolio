import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The link preview on Facebook, LinkedIn, X and the like: the name alone.
// Generated once at build time, and used by every page, since none sets its own.

export const alt = "Kent John B. Jordan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // ImageResponse can't read next/font's woff2 files, so the TTF lives in
  // src/assets/fonts (OFL licensed).
  const inter = await readFile(
    join(process.cwd(), "src/assets/fonts/Inter-SemiBold.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          color: "#f5f5f7",
          fontFamily: "Inter",
          fontSize: 116,
          letterSpacing: "-0.05em",
        }}>
        Kent John B. Jordan
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Inter", data: inter, style: "normal", weight: 600 }],
    },
  );
}
