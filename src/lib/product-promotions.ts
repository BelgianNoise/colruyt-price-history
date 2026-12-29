import "server-only";
import { cacheLife } from "next/cache";
import { query } from "@/lib/db";

export type PromotionTier = {
  percentOff: number;
  minQuantity: number;
  unit: "S" | "K"; // pieces, kilos
};

export type ProductPromotion = {
  id: string;
  endDay: string;
  tiers: PromotionTier[];
  otherProductIds: string[]; // in the same promotion, in this store
};

export async function getProductPromotions(
  storeId: string,
  productId: string,
): Promise<ProductPromotion[]> {
  "use cache";
  cacheLife("prices");
  return query<ProductPromotion>(
    `SELECT promotion.id::text, promotion.end_date::text AS "endDay",
            json_agg(json_build_object(
              'percentOff', discount_percentage,
              'minQuantity', CASE unit WHEN 'G' THEN min_quantity / 1000 ELSE min_quantity END,
              'unit', CASE unit WHEN 'G' THEN 'K' ELSE unit END
            ) ORDER BY min_quantity) AS tiers,
            ARRAY(SELECT product_id
                  FROM products.promotion_product
                  WHERE promotion_id = promotion.id AND place_id = $1
                    AND last_seen_at = link.last_seen_at
                    AND product_id <> $2) AS "otherProductIds"
     FROM products.promotion_product link
     JOIN products.promotion ON promotion.id = link.promotion_id
     JOIN products.promotion_benefit benefit ON benefit.promotion_id = promotion.id
     WHERE link.place_id = $1 AND link.product_id = $2
       AND link.last_seen_at = (SELECT max(scraped_at) FROM products.price WHERE place_id = $1)
       AND discount_percentage > 0 AND discount_percentage < 100
     GROUP BY promotion.id, link.last_seen_at
     ORDER BY promotion.end_date, promotion.id`,
    [storeId, productId],
  );
}
