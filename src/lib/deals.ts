import "server-only";
import { cacheLife } from "next/cache";
import { query } from "@/lib/db";

// A product that is more than 5% cheaper today than its average of the last 30
// days. Visitors see it as a "promo". Not the same as products.promotion, which
// is a promotion of Colruyt itself: a quantity price can also make it a deal.
export type Deal = {
  id: string;
  brand: string;
  name: string;
  content: string;
  image: string;
  isWeightArticle: boolean;
  price: number;
  minQuantity: number | null;
  unit: "S" | "K" | null;
  usualPrice: number;
  percentOff: number;
};

const DEAL_DAY = `(b.deal_since AT TIME ZONE 'Europe/Brussels')::date`;

function dealsQuery(where: string) {
  return `
    SELECT p.id, p.brand, p.name, p.content, p.square_image AS image,
           p.is_weight_article AS "isWeightArticle",
           b.best_price::float8 AS price, b.min_quantity::float8 AS "minQuantity", b.unit,
           a.average_30_days::float8 AS "usualPrice",
           b.percent_below_average::float8 AS "percentOff"
    FROM products.best_price b
    JOIN products.product p ON p.id = b.product_id
    JOIN products.average_price a USING (place_id, product_id)
    WHERE b.place_id = $1 AND ${where}
    ORDER BY b.percent_below_average DESC, p.id
    LIMIT $2`;
}

export async function getBiggestDeals(
  storeId: string,
  limit: number,
): Promise<Deal[]> {
  "use cache";
  cacheLife("prices");
  return query<Deal>(dealsQuery("b.percent_below_average > 5"), [storeId, limit]);
}

export async function countDeals(storeId: string): Promise<number> {
  "use cache";
  cacheLife("prices");
  const [{ count }] = await query<{ count: number }>(
    `SELECT count(*)::int AS count
     FROM products.best_price
     WHERE place_id = $1 AND percent_below_average > 5`,
    [storeId],
  );
  return count;
}

const MIN_NEW_DEALS = 6;

export type NewDealsPeriod = { since: string; count: number };

// Some days have no new deals at all, so this goes back as many days as needed.
export async function getNewDealsPeriod(
  storeId: string,
): Promise<NewDealsPeriod | null> {
  "use cache";
  cacheLife("prices");
  const days = await query<{ day: string; count: number }>(
    `SELECT ${DEAL_DAY}::text AS day, count(*)::int AS count
     FROM products.best_price b
     WHERE b.place_id = $1 AND b.deal_since IS NOT NULL
     GROUP BY 1
     ORDER BY 1 DESC`,
    [storeId],
  );
  let count = 0;
  for (const { day, count: countOfDay } of days) {
    count += countOfDay;
    if (count >= MIN_NEW_DEALS) return { since: day, count };
  }
  return null;
}

export type NewDeals = NewDealsPeriod & { deals: Deal[] };

export async function getNewDeals(
  storeId: string,
  limit: number,
): Promise<NewDeals | null> {
  "use cache";
  cacheLife("prices");
  const period = await getNewDealsPeriod(storeId);
  if (!period) return null;
  const deals = await query<Deal>(dealsQuery(`${DEAL_DAY} >= $3::date`), [
    storeId,
    limit,
    period.since,
  ]);
  return { ...period, deals };
}
