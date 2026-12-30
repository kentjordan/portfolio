import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The link preview on Facebook, LinkedIn, X and the like: the portrait and the
// name, like the home page's hero. The face is centered, because some apps crop
// the picture to a square. Generated once at build time, and used by every page,
// since none sets its own.

export const alt = "Black and white portrait of Kent John B. Jordan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (path: string) =>
  readFile(join(process.cwd(), "src/assets", path));

export default async function OpengraphImage() {
  // ImageResponse can't read next/font's woff2 files or the hero's WebP, so this
  // uses a TTF (OFL licensed) and the original PNG of the portrait.
  const [inter, portrait] = await Promise.all([
    asset("fonts/Inter-SemiBold.ttf"),
    asset("me.png"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 48,
          background: "#000",
          color: "#f5f5f7",
          fontFamily: "Inter",
          fontSize: 110,
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={`data:image/png;base64,${portrait.toString("base64")}`}
          width={738}
          height={630}
          style={{ position: "absolute", left: 216, top: 14 }}
        />
        {/* Fades the shirt to black, so the name stands out. */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 400,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,.6) 45%, rgba(0,0,0,.92) 80%, #000)",
          }}
        />
        <div style={{ position: "relative", display: "flex" }}>
          Kent John B. Jordan
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Inter", data: inter, style: "normal", weight: 600 }],
    },
  );
}
