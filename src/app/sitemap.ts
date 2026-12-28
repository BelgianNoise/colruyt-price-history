import type { MetadataRoute } from "next";
import { getLastPriceDay } from "@/lib/catalogue";
import { DEFAULT_STORE_ID, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastPriceDay = await getLastPriceDay(DEFAULT_STORE_ID);
  return [SITE_URL, `${SITE_URL}/promos`, `${SITE_URL}/zoeken`].map((url) => ({
    url,
    lastModified: lastPriceDay ?? undefined,
  }));
}
