import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import OpenGraphImage from "@/app/opengraph-image";
import { ProductLinkPreview } from "@/components/product-page/product-link-preview";
import { cutOutProduct } from "@/lib/cutout";
import { formatDealCondition } from "@/lib/deal-condition";
import { formatEuro, formatProductName } from "@/lib/format";
import {
  getOpenGraphOptions,
  loadLogo,
  OPEN_GRAPH_SIZE,
} from "@/lib/open-graph";
import { getProductDetails } from "@/lib/product-details";
import { getStoreOrDefault } from "@/lib/stores";

export const size = OPEN_GRAPH_SIZE;
export const contentType = "image/png";

const CACHE = "public, max-age=900, s-maxage=900"; // 15 minutes, like the prices

async function loadPhoto(url: string) {
  const photo = await fetch(url);
  if (!photo.ok) return null;
  const cutout = await cutOutProduct(await photo.arrayBuffer(), "PNG"); // next/og can't draw webp
  return `data:image/png;base64,${Buffer.from(cutout).toString("base64")}`;
}

export default async function ProductOpenGraphImage({
  params,
}: {
  params: Promise<{ store: string; id: string }>;
}) {
  const { store: storeId, id } = await params;
  const store = await getStoreOrDefault(storeId);
  const product = /^\d+$/.test(id)
    ? await getProductDetails(store.id, id)
    : null;
  const photo = product?.image && (await loadPhoto(product.image));
  if (!product || !photo) return OpenGraphImage();

  const [options, logo, t, tDeal] = await Promise.all([
    getOpenGraphOptions(),
    loadLogo(),
    getTranslations("product-page.link-preview"),
    getTranslations("deal"),
  ]);
  const { price, isWeightArticle } = product;
  return new ImageResponse(
    <ProductLinkPreview
      logo={logo}
      photo={photo}
      name={formatProductName(product.brand, product.name)}
      price={
        price && {
          amount: formatEuro(price.best),
          condition: formatDealCondition(tDeal, {
            minQuantity: price.minQuantity,
            isWeightArticle,
            withUnit: true,
          }),
          percentOff: price.percentOff,
          when: t("when", { store: store.name, day: new Date() }),
        }
      }
      noPrice={t("no-price")}
    />,
    { ...options, headers: { "Cache-Control": CACHE } },
  );
}
