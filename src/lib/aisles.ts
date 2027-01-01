import "server-only";
import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { query } from "@/lib/db";
import { formatAisleName } from "@/lib/format";
import { IMAGE_BUCKET } from "@/lib/product-images";
import type { Aisle } from "@/lib/products";

export type AisleWithPhoto = Aisle & { photo: string | null };

// The photo of an aisle is the one of this product.
const PHOTO_PRODUCT_IDS = [
  "158778", // Dranken: Coca-Cola Zero 1,5L
  "1310850", // Lichaamsverzorging: Nivea crème
  "1282506", // Niet-voeding: Duracell AA
  "320393", // Kruidenierswaren: Heinz tomato ketchup
  "583", // Zuivel: Campina halfvolle melk
  "1319035", // Onderhoud: Dreft
  "29775", // Koeken: Prince vanille
  "888054", // Bereidingen: Boni zalmfilet
  "227071", // Wijn: Beaumes de Venise
  "113343", // Diepvries: Boni fijne frieten
  "1054", // Brood: Everyday bruin brood
  "2204", // Groenten en fruit: Boni bananen
  "760513", // Gezondheid: Juvamine vitamine D
  "8149", // Beenhouwerij: gehakt
  "47173", // Huisdieren: Pedigree Markies
  "818", // Conserven: Boni tomatenstukjes
  "1307710", // Baby: Pampers baby-dry
  "1320138", // Chips: Lay's Paprika
];

// Products without an aisle are in one with an empty name.
export async function formatAisleNames<T extends { name: string }>(
  aisles: T[],
): Promise<T[]> {
  const t = await getTranslations("aisles");
  return aisles.map((aisle) => ({
    ...aisle,
    name: aisle.name ? formatAisleName(aisle.name) : t("other"),
  }));
}

export async function getAisles(storeId: string): Promise<AisleWithPhoto[]> {
  "use cache";
  cacheLife("prices");
  const aisles = await query<AisleWithPhoto>(
    `SELECT coalesce(nullif(p.top_category_id, ''), 'other') AS id,
            min(p.top_category_name) AS name,
            count(*)::int AS count,
            (SELECT CASE WHEN saved.source_url IS NULL THEN photo.square_image
                         ELSE '${IMAGE_BUCKET}' || saved.original_key END
             FROM products.product photo
             LEFT JOIN products.image saved ON saved.source_url = photo.square_image
             WHERE photo.id = ANY ($2) AND photo.top_category_id = p.top_category_id
             LIMIT 1) AS photo
     FROM products.best_price b
     JOIN products.product p ON p.id = b.product_id
     WHERE b.place_id = $1
     GROUP BY p.top_category_id
     ORDER BY p.top_category_id = '', count DESC, name`,
    [storeId, PHOTO_PRODUCT_IDS],
  );
  return formatAisleNames(aisles);
}
