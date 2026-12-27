import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

const SIZE = { width: 1200, height: 630 };

export async function generateImageMetadata() {
  const t = await getTranslations("open-graph-image");
  const tSite = await getTranslations("site");
  return [
    {
      id: "default",
      alt: t("alt", { name: tSite("alternative-name") }),
      size: SIZE,
      contentType: "image/png",
    },
  ];
}

async function loadFont() {
  "use cache";
  cacheLife("max");
  const file = await readFile(
    join(process.cwd(), "src/assets/fonts/AlegreyaSans-Black.ttf"),
  );
  return new Uint8Array(file).buffer;
}

async function loadLogo() {
  "use cache";
  cacheLife("max");
  const file = await readFile(
    join(process.cwd(), "brand/logo-on-orange.svg"),
    "base64",
  );
  return `data:image/svg+xml;base64,${file}`;
}

export default async function OpenGraphImage() {
  const [font, logo] = await Promise.all([loadFont(), loadLogo()]);
  const t = await getTranslations("open-graph-image");
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 72px 64px",
        background: "#f5822a",
        color: "#1e1208",
        fontFamily: "Alegreya Sans",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={456} height={150} />
      <div style={{ fontSize: 156, lineHeight: 0.86, letterSpacing: "-0.02em" }}>
        {t("title")}
      </div>
    </div>,
    { ...SIZE, fonts: [{ name: "Alegreya Sans", data: font, weight: 900 }] },
  );
}
