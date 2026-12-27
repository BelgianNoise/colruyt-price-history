import "server-only";
import { cacheLife } from "next/cache";
import { query } from "@/lib/db";
import { getNewDealsPeriod, type Deal } from "@/lib/deals";
import type { PromoFilters } from "@/lib/promo-filters";

export type Aisle = { id: string; name: string; count: number };
export type Promos = { aisles: Aisle[]; deals: Deal[] };

// Everything the promos page shows, in one query:
//   $1 the store
//   $2 the first day that counts as new, or null for all deals
//   $3 the search text, or '' for no search
//   $4 the selected aisles, or '{}' for all aisles
//   $5 how many promos to show
const PROMOS_QUERY = `
  WITH

  -- Step 1: split the search text into words, written the same way as
  -- product.search_text. "Côte d'Or" becomes: cote, dor.
  searched AS (
    SELECT unnest(string_to_array(products.searchable($3), ' ')) AS word
  ),

  -- Step 2: get all deals of the store and give each one a score, from 0 (does
  -- not match) to 1 (matches). The word that matches worst decides the score.
  -- MATERIALIZED: without it, Postgres calculates every score more than once.
  scored AS MATERIALIZED (
    SELECT p.id, p.brand, p.name, p.content, p.square_image AS image,
           p.is_weight_article AS "isWeightArticle",
           b.best_price::float8 AS price,
           b.min_quantity::float8 AS "minQuantity",
           b.unit,
           a.average_30_days::float8 AS "usualPrice",
           b.percent_below_average::float8 AS "percentOff",
           coalesce(nullif(p.top_category_id, ''), 'other') AS "aisleId",
           p.top_category_name AS "aisleName",
           CASE
             -- not a new deal
             WHEN $2::date IS NOT NULL AND b.deal_since IS NULL THEN 0
             WHEN (b.deal_since AT TIME ZONE 'Europe/Brussels')::date < $2::date THEN 0
             ELSE (
               SELECT coalesce(min(
                 CASE
                   -- part of a longer word: "bier" in "abdijbier"
                   WHEN length(word) > 3 AND strpos(p.search_text, word) > 0 THEN 1
                   -- looks like one of the words: "koffiee" and "koffie"
                   ELSE word_similarity(word, p.search_text)
                 END
               ), 1) -- no search: everything matches
               FROM searched
             )
           END AS score
    FROM products.best_price b
    JOIN products.product p ON p.id = b.product_id
    JOIN products.average_price a USING (place_id, product_id)
    WHERE b.place_id = $1 AND b.percent_below_average > 5
  ),

  -- Step 3: decide which deals are found. Normally the score has to be above
  -- 0.6. If no deal gets there, it is probably a typo ("boursain") and 0.5 is
  -- enough.
  deal AS (
    SELECT *,
           score >= 0.5 AND (score > 0.6 OR max(score) OVER () <= 0.6) AS "isFound"
    FROM scored
  ),

  -- Step 4: count the found deals per aisle, for the list of aisles. Aisles
  -- with 0 are included, because they can be one of the selected ones.
  aisle AS (
    SELECT "aisleId" AS id,
           min("aisleName") AS name,
           (count(*) FILTER (WHERE "isFound"))::int AS count
    FROM deal
    GROUP BY "aisleId"
    ORDER BY "aisleId" = 'other', count(*) DESC
  ),

  -- Step 5: pick the deals to show, biggest discount first.
  shown AS (
    SELECT *
    FROM deal
    WHERE "isFound" AND ("aisleId" = ANY ($4) OR $4 = '{}')
    ORDER BY "percentOff" DESC, id
    LIMIT $5
  )

  -- One row with two lists. A list is null when it is empty.
  SELECT (SELECT json_agg(aisle) FROM aisle) AS aisles,
         (SELECT json_agg(shown) FROM shown) AS deals`;

export async function getPromos(
  storeId: string,
  { onlyNew, search, aisles, limit }: PromoFilters,
): Promise<Promos> {
  "use cache";
  cacheLife("prices");
  const newDeals = onlyNew ? await getNewDealsPeriod(storeId) : null;
  if (onlyNew && !newDeals) return { aisles: [], deals: [] };

  const [promos] = await query<{
    aisles: Aisle[] | null;
    deals: Deal[] | null;
  }>(PROMOS_QUERY, [storeId, newDeals?.since ?? null, search, aisles, limit]);
  return { aisles: promos.aisles ?? [], deals: promos.deals ?? [] };
}
