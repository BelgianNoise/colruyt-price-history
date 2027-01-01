import "server-only";
import { cacheLife } from "next/cache";
import { formatAisleNames } from "@/lib/aisles";
import { query } from "@/lib/db";
import { PRODUCT_IMAGES, SAVED_IMAGES } from "@/lib/product-images";

export type ProductPrice = {
  best: number;
  minQuantity: number | null; // to buy for the best price
  single: number; // without quantity price or promotion
  quantityPrice: { price: number; minQuantity: number } | null;
  usual: number;
  percentOff: number | null; // null: not a deal
  perUnit: number | null; // at the best price, null: the same as the best price
  unit: "K" | "L" | "S" | "D" | "M"; // kilo, liter, piece, dose, meter
};

export type LastSale = { day: string; price: number };

export type ProductDetails = {
  id: string;
  brand: string;
  fullBrandName: string; // "Ben & Jerry's", brand is "B&J"
  name: string;
  content: string;
  image: string | null;
  cutout: string | null; // null: not made yet
  isWeightArticle: boolean;
  articleNumber: string;
  countryOfOrigin: string;
  alcoholVolume: string;
  isBio: boolean;
  isPrivateLabel: boolean;
  aisle: { id: string; name: string };
  price: ProductPrice | null; // null: the store doesn't sell it today
  lastSale: LastSale | null; // null: still sold, or never sold in the store
};

export async function getProductDetails(
  storeId: string,
  productId: string,
): Promise<ProductDetails | null> {
  "use cache";
  cacheLife("prices");
  const [product] = await query<ProductDetails>(
    `SELECT p.id, p.brand, p.name, p.content, ${PRODUCT_IMAGES},
            p.is_weight_article AS "isWeightArticle",
            coalesce(nullif(p.seo_brand, ''), p.brand) AS "fullBrandName",
            p.commercial_article_number AS "articleNumber",
            p.country_of_origin AS "countryOfOrigin",
            p.alcohol_volume AS "alcoholVolume",
            p.is_bio AS "isBio", p.is_private_label AS "isPrivateLabel",
            json_build_object(
              'id', coalesce(nullif(p.top_category_id, ''), 'other'),
              'name', p.top_category_name
            ) AS aisle,
            CASE WHEN b.product_id IS NOT NULL THEN json_build_object(
              'best', b.best_price,
              'minQuantity', b.min_quantity,
              'single', latest.basic_price,
              'quantityPrice', CASE WHEN latest.quantity_price IS NOT NULL THEN json_build_object(
                'price', latest.quantity_price,
                'minQuantity', latest.quantity_price_quantity
              ) END,
              'usual', a.average_30_days,
              'percentOff', CASE WHEN b.percent_below_average > 5 THEN b.percent_below_average END,
              'perUnit', CASE WHEN round(latest.measurement_unit_price, 2) <> round(latest.basic_price, 2)
                              THEN latest.measurement_unit_price * b.best_price / latest.basic_price END,
              'unit', latest.measurement_unit
            ) END AS price,
            CASE WHEN b.product_id IS NULL AND latest.scraped_at IS NOT NULL THEN json_build_object(
              'day', (latest.scraped_at AT TIME ZONE 'Europe/Brussels')::date,
              'price', latest.basic_price
            ) END AS "lastSale"
     FROM products.product p
     ${SAVED_IMAGES}
     LEFT JOIN products.best_price b ON b.product_id = p.id AND b.place_id = $1
     LEFT JOIN products.average_price a ON a.product_id = p.id AND a.place_id = $1
     LEFT JOIN LATERAL (
       SELECT scraped_at, basic_price, quantity_price, quantity_price_quantity,
              measurement_unit, measurement_unit_price
       FROM products.price
       WHERE product_id = p.id AND place_id = $1
       ORDER BY scraped_at DESC
       LIMIT 1
     ) latest ON true
     WHERE p.id = $2`,
    [storeId, productId],
  );
  if (!product) return null;
  const [aisle] = await formatAisleNames([product.aisle]);
  return { ...product, aisle };
}
