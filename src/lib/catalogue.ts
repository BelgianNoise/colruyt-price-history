import "server-only";
import { cacheLife } from "next/cache";
import { query } from "@/lib/db";

// Only products still sold in at least one store: products.product also has all old ones.
export async function countProducts(): Promise<number> {
  "use cache";
  cacheLife("prices");
  const [{ count }] = await query<{ count: number }>(`
    SELECT count(DISTINCT product_id)::int AS count
    FROM products.best_price`);
  return count;
}

export async function getSoldProductIds(): Promise<string[]> {
  "use cache";
  cacheLife("prices");
  const products = await query<{ id: string }>(`
    SELECT DISTINCT product_id AS id
    FROM products.best_price
    ORDER BY id`);
  return products.map(({ id }) => id);
}

export async function getLastPriceDay(
  storeId: string,
): Promise<string | null> {
  "use cache";
  cacheLife("prices");
  const [{ day }] = await query<{ day: string | null }>(
    `SELECT (max(scraped_at) AT TIME ZONE 'Europe/Brussels')::date::text AS day
     FROM products.price
     WHERE place_id = $1`,
    [storeId],
  );
  return day;
}
