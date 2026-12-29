import "server-only";
import { cacheLife } from "next/cache";
import { getLastPriceDay } from "@/lib/catalogue";
import { query } from "@/lib/db";
import type { PricePoint } from "@/lib/price-chart";

type PriceChange = {
  storeId: string;
  day: string;
  price: number | null; // null: no longer sold in this store
};

// Up to 14 days without prices is a scrape that failed, not a product that disappeared.
async function getPriceChangesOfAllStores(
  productId: string,
): Promise<PriceChange[]> {
  return query<PriceChange>(
    `WITH daily_price AS (
       SELECT DISTINCT ON (place_id, day)
         place_id,
         (scraped_at AT TIME ZONE 'Europe/Brussels')::date AS day,
         basic_price AS price
       FROM products.price
       WHERE product_id = $1
       ORDER BY place_id, day, scraped_at DESC
     ),
     compared_price AS (
       SELECT
         place_id,
         day,
         price,
         lag(price) OVER same_store AS previous_price,
         day - lag(day) OVER same_store AS days_since_previous,
         lead(day) OVER same_store - day AS days_until_next
       FROM daily_price
       WINDOW same_store AS (PARTITION BY place_id ORDER BY day)
     ),
     new_price AS (
       SELECT place_id, day, price
       FROM compared_price
       WHERE price IS DISTINCT FROM previous_price
          OR days_since_previous > 14
     ),
     still_sold AS (
       SELECT place_id
       FROM products.best_price
       WHERE product_id = $1
     ),
     no_longer_sold AS (
       SELECT place_id, day + 1 AS day, NULL::numeric AS price
       FROM compared_price
       WHERE days_until_next > 14
          OR (days_until_next IS NULL AND place_id NOT IN (SELECT place_id FROM still_sold))
     )
     SELECT place_id AS "storeId", day::text, price::float
     FROM (SELECT * FROM new_price UNION ALL SELECT * FROM no_longer_sold) AS price_change
     ORDER BY price_change.day`,
    [productId],
  );
}

// Normal prices, without quantity price or promotion. Starts on the first day any store sold the
// product, empty if this store never did. A point is valid until the next one. Ends on the last day
// with prices, or on the day the last store stopped selling it.
export async function getPriceHistory(
  storeId: string,
  productId: string,
): Promise<PricePoint[]> {
  "use cache";
  cacheLife("prices");
  const [priceChanges, lastPriceDay] = await Promise.all([
    getPriceChangesOfAllStores(productId),
    getLastPriceDay(storeId),
  ]);
  const changesByDay = Map.groupBy(priceChanges, ({ day }) => day);

  const currentPrices = new Map<string, number>(); // by store
  const points: PricePoint[] = [];
  for (const [day, changesOfDay] of changesByDay) {
    for (const change of changesOfDay) {
      if (change.price === null) currentPrices.delete(change.storeId);
      else currentPrices.set(change.storeId, change.price);
    }
    points.push({ day, ...summarizePrices(currentPrices, storeId) });
  }

  const wasEverSoldHere = points.some(({ own }) => own !== null);
  if (!wasEverSoldHere) return [];

  const isStillSold = currentPrices.size > 0;
  const lastPoint = points[points.length - 1];
  if (isStillSold && lastPriceDay && lastPoint.day < lastPriceDay) {
    points.push({ ...lastPoint, day: lastPriceDay });
  }
  return points;
}

function summarizePrices(
  priceByStore: Map<string, number>,
  ownStoreId: string,
): Omit<PricePoint, "day"> {
  const own = priceByStore.get(ownStoreId) ?? null;
  const isSoldElsewhere = [...priceByStore.keys()].some(
    (storeId) => storeId !== ownStoreId,
  );
  if (!isSoldElsewhere) return { own, lowest: null, highest: null };

  const allPrices = [...priceByStore.values()];
  return {
    own,
    lowest: Math.min(...allPrices),
    highest: Math.max(...allPrices),
  };
}
