import "server-only";
import { query } from "@/lib/db";

export async function getFavouriteProductIds(
  externalAuthProviderId: string,
): Promise<string[]> {
  const favourites = await query<{ productId: string }>(
    `SELECT f.product_id AS "productId"
     FROM site.favourite f
     JOIN site.user u ON u.id = f.user_id
     WHERE u.external_auth_provider_id = $1
     ORDER BY f.added_at DESC`,
    [externalAuthProviderId],
  );
  return favourites.map(({ productId }) => productId);
}

export async function addFavourite(
  externalAuthProviderId: string,
  productId: string,
) {
  await query(
    `INSERT INTO site.favourite (user_id, product_id)
     SELECT id, $2 FROM site.user WHERE external_auth_provider_id = $1
     ON CONFLICT DO NOTHING`,
    [externalAuthProviderId, productId],
  );
}

export async function removeFavourite(
  externalAuthProviderId: string,
  productId: string,
) {
  await query(
    `DELETE FROM site.favourite f
     USING site.user u
     WHERE u.id = f.user_id
       AND u.external_auth_provider_id = $1
       AND f.product_id = $2`,
    [externalAuthProviderId, productId],
  );
}
