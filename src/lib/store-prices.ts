import "server-only";
import { cacheLife } from "next/cache";
import { query } from "@/lib/db";

export type StorePrice = {
  storeId: string;
  storeName: string;
  price: number | null; // without quantity price or promotion, null: not sold there today
};

export async function getStorePrices(productId: string): Promise<StorePrice[]> {
  "use cache";
  cacheLife("prices");
  return query<StorePrice>(
    `SELECT s.place_id AS "storeId", coalesce(settings.display_name, s.name) AS "storeName",
            latest.basic_price::float AS price
     FROM scraper.store s
     LEFT JOIN site.store_settings settings ON settings.place_id = s.place_id
     LEFT JOIN products.best_price b ON b.place_id = s.place_id AND b.product_id = $1
     LEFT JOIN LATERAL (
       SELECT basic_price
       FROM products.price
       WHERE product_id = b.product_id AND place_id = b.place_id
       ORDER BY scraped_at DESC
       LIMIT 1
     ) latest ON true
     WHERE s.enabled
     ORDER BY "storeName"`,
    [productId],
  );
}
