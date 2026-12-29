import "server-only";
import { cacheLife } from "next/cache";
import { query } from "@/lib/db";
import { PRODUCT_COLUMNS, PRODUCT_TABLES, type Product } from "@/lib/products";

// The 100 products of the same aisle that are closest to it on the shelves, best
// matching name first.
// Uses the shelves of another store if this one doesn't sell the product.
export async function getSimilarProducts(
  storeId: string,
  productId: string,
  limit: number,
): Promise<Product[]> {
  "use cache";
  cacheLife("prices");
  return query<Product>(
    `WITH viewed AS (
       SELECT place_id, scraped_at, walk_route_number, top_category_id, brand || ' ' || name AS name
       FROM products.price
       JOIN products.product ON product.id = price.product_id
       WHERE product.id = $3 AND walk_route_number IS NOT NULL
       ORDER BY place_id = $1 DESC, scraped_at DESC
       LIMIT 1
     ),
     nearby AS (
       SELECT product.id
       FROM viewed
       JOIN products.price USING (place_id, scraped_at)
       JOIN products.product ON product.id = price.product_id
       WHERE product.id <> $3
         AND product.id IN (SELECT product_id FROM products.best_price WHERE place_id = $1)
         AND (product.top_category_id = viewed.top_category_id OR viewed.top_category_id = '')
       ORDER BY abs(price.walk_route_number - viewed.walk_route_number)
       LIMIT 100
     )
     SELECT ${PRODUCT_COLUMNS}
     FROM ${PRODUCT_TABLES}
     JOIN nearby ON nearby.id = p.id
     CROSS JOIN viewed
     WHERE b.place_id = $1
     ORDER BY similarity(products.searchable(p.brand || ' ' || p.name), products.searchable(viewed.name)) DESC, p.id
     LIMIT $2`,
    [storeId, limit, productId],
  );
}
