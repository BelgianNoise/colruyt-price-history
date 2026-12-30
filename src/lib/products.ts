import "server-only";
import { cacheLife } from "next/cache";
import { formatAisleNames } from "@/lib/aisles";
import { query } from "@/lib/db";

export type Aisle = { id: string; name: string; count: number };

export type Product = {
  id: string;
  brand: string;
  name: string;
  content: string;
  image: string | null;
  isWeightArticle: boolean;
  price: number;
  minQuantity: number | null;
  unit: "S" | "K" | null;
  usualPrice: number;
  percentOff: number | null; // null: not a deal
};

export type ProductsPage = {
  aisles: Aisle[];
  products: Product[];
  productCount: number;
  dealCount: number;
};

type ProductsQuery = {
  search: string;
  aisles: string[];
  limit: number;
  onlyDeals: boolean;
  dealsSince?: string | null;
  biggestDiscountFirst?: boolean;
  productIds?: string[];
};

// A product without a photo has the address of a picture we can't reach.
export const PRODUCT_IMAGE = `
  nullif(p.square_image, 'https://ecgproductsvc.colruyt.int/noPicForArticle_5.jpg')`;

// What the promos and the search page show, in one query:
//   $1 the store
//   $2 the search text, or '' for no search
//   $3 the selected aisles, or '{}' for all aisles
//   $4 how many products to show
//   $5 true to only show deals
//   $6 the first day that counts as new, or null for all deals
//   $7 true for the biggest discount first, false for the best match first
//   $8 only these products, or null for all products
const PRODUCTS_QUERY = `
  WITH

  -- Step 1: split the search text into words, written the same way as
  -- product.search_text. "Côte d'Or" becomes: cote, dor.
  searched AS (
    SELECT unnest(string_to_array(products.searchable($2), ' ')) AS word
  ),

  -- Step 2: get everything the store sells and see how well each product
  -- matches, from 0 to 4. The word that matches worst decides.
  -- In a regular expression, \\m is the start of a word and \\M the end.
  product AS MATERIALIZED (
    SELECT p.id, p.brand, p.name, p.content, ${PRODUCT_IMAGE} AS image,
           p.is_weight_article AS "isWeightArticle",
           p.search_text,
           coalesce(nullif(p.top_category_id, ''), 'other') AS "aisleId",
           p.top_category_name AS "aisleName",
           b.best_price::float8 AS price,
           b.min_quantity::float8 AS "minQuantity",
           b.unit,
           b.deal_since,
           a.average_30_days::float8 AS "usualPrice",
           CASE WHEN b.percent_below_average > 5
                THEN b.percent_below_average::float8 END AS "percentOff",
           (
             SELECT coalesce(min(
               CASE
                 WHEN own_text ~ ('\\m' || word || '\\M') THEN 4 -- "koffie"
                 WHEN own_text ~ (word || '\\M') THEN 3          -- "oploskoffie"
                 WHEN own_text ~ ('\\m' || word) THEN 2          -- "koffiemelk"
                 WHEN p.search_text ~ ('\\m' || word || '|' || word || '\\M') THEN 1 -- the aisle
                 ELSE 0
               END
             ), 4) -- no search: everything matches
             FROM searched
           ) AS match
    FROM products.best_price b
    JOIN products.product p ON p.id = b.product_id
    JOIN products.average_price a USING (place_id, product_id)
    -- search_text without the name of the aisle at the end
    CROSS JOIN left(
      p.search_text,
      length(p.search_text) - length(split_part(p.top_category_name, '/', 1))
    ) AS own_text
    WHERE b.place_id = $1 AND ($8::text[] IS NULL OR p.id = ANY ($8))
  ),

  -- Step 3: only when nothing matches, it is probably a typo. Then give each
  -- product a score from 0 to 1 for how much it looks like the search text.
  typo AS MATERIALIZED (
    SELECT id, (
      SELECT min(word_similarity(word, search_text)) FROM searched
    ) AS score
    FROM product
    WHERE NOT EXISTS (SELECT FROM product WHERE match > 0)
  ),

  -- Step 4: the products that are found. A typo has to score above 0.6. If
  -- nothing gets there ("boursain"), 0.5 is enough.
  found AS (
    SELECT product.*, score,
           "aisleId" = ANY ($3) OR $3 = '{}' AS "inSelectedAisle",
           "percentOff" IS NOT NULL AND (
             $6::date IS NULL
             OR (deal_since AT TIME ZONE 'Europe/Brussels')::date >= $6::date
           ) AS "isDeal"
    FROM product
    LEFT JOIN typo USING (id)
    WHERE match > 0
       OR score > 0.6
       OR (score >= 0.5 AND (SELECT max(score) FROM typo) <= 0.6)
  ),

  -- Step 5: count the found products per aisle, for the list of aisles. Aisles
  -- with 0 are included, because they can be one of the selected ones.
  aisle AS (
    SELECT product."aisleId" AS id,
           min(product."aisleName") AS name,
           (count(found.id) FILTER (WHERE "isDeal" OR NOT $5))::int AS count
    FROM product
    LEFT JOIN found USING (id)
    GROUP BY product."aisleId"
    ORDER BY product."aisleId" = 'other', count DESC, name
  ),

  -- Step 6: pick the products to show. The id comes last, so the order is
  -- always the same when "show more" is clicked.
  shown AS (
    SELECT *
    FROM found
    WHERE "inSelectedAisle" AND ("isDeal" OR NOT $5)
    ORDER BY CASE WHEN $7 THEN "percentOff" END DESC,
             match DESC,
             score DESC,
             CASE WHEN $2 <> '' THEN similarity(products.searchable($2), search_text) END DESC,
             id
    LIMIT $4
  )

  -- One row with two lists. A list is null when it is empty.
  SELECT (SELECT json_agg(aisle) FROM aisle) AS aisles,
         (SELECT json_agg(shown) FROM shown) AS products,
         (SELECT count(*)::int FROM found WHERE "inSelectedAisle") AS "productCount",
         (SELECT count(*)::int FROM found WHERE "inSelectedAisle" AND "isDeal") AS "dealCount"`;

export async function getProducts(
  storeId: string,
  {
    search,
    aisles,
    limit,
    onlyDeals,
    dealsSince = null,
    biggestDiscountFirst = false,
    productIds,
  }: ProductsQuery,
): Promise<ProductsPage> {
  "use cache";
  cacheLife("prices");
  const [page] = await query<{
    aisles: Aisle[] | null;
    products: Product[] | null;
    productCount: number;
    dealCount: number;
  }>(PRODUCTS_QUERY, [
    storeId,
    search,
    aisles,
    limit,
    onlyDeals,
    dealsSince,
    biggestDiscountFirst,
    productIds,
  ]);
  return {
    ...page,
    aisles: await formatAisleNames(page.aisles ?? []),
    products: page.products ?? [],
  };
}

// The columns of the type Product.
export const PRODUCT_COLUMNS = `
  p.id, p.brand, p.name, p.content, ${PRODUCT_IMAGE} AS image,
  p.is_weight_article AS "isWeightArticle",
  b.best_price::float8 AS price, b.min_quantity::float8 AS "minQuantity", b.unit,
  a.average_30_days::float8 AS "usualPrice",
  CASE WHEN b.percent_below_average > 5
       THEN b.percent_below_average::float8 END AS "percentOff"`;

export const PRODUCT_TABLES = `
  products.best_price b
  JOIN products.product p ON p.id = b.product_id
  JOIN products.average_price a USING (place_id, product_id)`;

// $1 is the store, $2 how many products.
export function biggestDiscountQuery(where: string) {
  return `
    SELECT ${PRODUCT_COLUMNS}
    FROM ${PRODUCT_TABLES}
    WHERE b.place_id = $1 AND ${where}
    ORDER BY b.percent_below_average DESC, p.id
    LIMIT $2`;
}

export async function getProductsById(
  storeId: string,
  ids: string[],
  limit: number,
): Promise<Product[]> {
  "use cache";
  cacheLife("prices");
  return query<Product>(biggestDiscountQuery("p.id = ANY($3)"), [
    storeId,
    limit,
    ids,
  ]);
}
