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

export type Promotion = {
  endDay: string;
  tiers: PromotionTier[];
  productIds: string[]; // in this store
};

export type PastPromotion = {
  id: string;
  startDay: string;
  endDay: string;
  tiers: PromotionTier[] | null;
};

const TIERS = `json_agg(json_build_object(
  'percentOff', discount_percentage,
  'minQuantity', CASE unit WHEN 'G' THEN min_quantity / 1000 ELSE min_quantity END,
  'unit', CASE unit WHEN 'G' THEN 'K' ELSE unit END
) ORDER BY min_quantity)`;

export async function getProductPromotions(
  storeId: string,
  productId: string,
): Promise<ProductPromotion[]> {
  "use cache";
  cacheLife("prices");
  return query<ProductPromotion>(
    `SELECT promotion.id::text, promotion.end_date::text AS "endDay",
            ${TIERS} AS tiers,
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

// Up to one year old promotions
export async function getPastPromotions(
  storeId: string,
  productId: string,
): Promise<PastPromotion[]> {
  "use cache";
  cacheLife("prices");
  return query<PastPromotion>(
    `SELECT promotion.id::text, start_date::text AS "startDay",
            (last_seen_at AT TIME ZONE 'Europe/Brussels')::date::text AS "endDay",
            ${TIERS} FILTER (WHERE discount_percentage IS NOT NULL) AS tiers
     FROM products.promotion_product
     JOIN products.promotion ON promotion.id = promotion_id
     LEFT JOIN products.promotion_benefit USING (promotion_id)
     WHERE place_id = $1 AND product_id = $2
       AND last_seen_at < (SELECT max(scraped_at) FROM products.price WHERE place_id = $1)
       AND last_seen_at > now() - interval '1 year'
       AND (discount_percentage IS NULL OR discount_percentage BETWEEN 1 AND 99)
     GROUP BY promotion.id, last_seen_at
     ORDER BY last_seen_at DESC`,
    [storeId, productId],
  );
}

export async function getRunningPromotion(
  storeId: string,
  promotionId: string,
): Promise<Promotion | undefined> {
  "use cache";
  cacheLife("prices");
  const [promotion] = await query<Promotion>(
    `SELECT end_date::text AS "endDay", ${TIERS} AS tiers,
            ARRAY(SELECT product_id
                  FROM products.promotion_product
                  WHERE promotion_id = promotion.id AND place_id = $1
                    AND last_seen_at = (SELECT max(scraped_at) FROM products.price WHERE place_id = $1)
            ) AS "productIds"
     FROM products.promotion
     JOIN products.promotion_benefit benefit ON benefit.promotion_id = promotion.id
     WHERE promotion.id = $2 AND discount_percentage > 0 AND discount_percentage < 100
     GROUP BY promotion.id`,
    [storeId, promotionId],
  );
  return promotion?.productIds.length > 0 ? promotion : undefined;
}
