import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import {
  getOpenGraphOptions,
  loadLogo,
  OPEN_GRAPH_SIZE,
} from "@/lib/open-graph";

export async function generateImageMetadata() {
  const t = await getTranslations("open-graph-image");
  const tSite = await getTranslations("site");
  return [
    {
      id: "default",
      alt: t("alt", { name: tSite("alternative-name") }),
      size: OPEN_GRAPH_SIZE,
      contentType: "image/png",
    },
  ];
}

export default async function OpenGraphImage() {
  const [options, logo] = await Promise.all([
    getOpenGraphOptions(),
    loadLogo(),
  ]);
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
    options,
  );
}
