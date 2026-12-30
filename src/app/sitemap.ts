import type { MetadataRoute } from "next";
import { getLastPriceDay, getSoldProductIds } from "@/lib/catalogue";
import { DEFAULT_STORE_ID, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [lastPriceDay, productIds] = await Promise.all([
    getLastPriceDay(DEFAULT_STORE_ID),
    getSoldProductIds(),
  ]);
  return [
    ...[SITE_URL, `${SITE_URL}/promos`, `${SITE_URL}/zoeken`].map((url) => ({
      url,
      lastModified: lastPriceDay ?? undefined,
    })),
    ...productIds.map((id) => ({ url: `${SITE_URL}/product/${id}` })),
  ];
}
