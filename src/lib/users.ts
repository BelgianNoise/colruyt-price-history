import "server-only";
import { query } from "@/lib/db";

export async function getSelectedStoreId(
  externalAuthProviderId: string,
): Promise<string | null> {
  const [user] = await query<{ storeId: string | null }>(
    `SELECT selected_place_id AS "storeId"
     FROM site.user
     WHERE external_auth_provider_id = $1`,
    [externalAuthProviderId],
  );
  return user?.storeId ?? null;
}

export async function saveSelectedStoreId(
  externalAuthProviderId: string,
  storeId: string | null,
) {
  await query(
    `INSERT INTO site.user (external_auth_provider_id, selected_place_id)
     VALUES ($1, $2)
     ON CONFLICT (external_auth_provider_id)
     DO UPDATE SET selected_place_id = excluded.selected_place_id`,
    [externalAuthProviderId, storeId],
  );
}

export async function deleteUser(externalAuthProviderId: string) {
  await query(`DELETE FROM site.user WHERE external_auth_provider_id = $1`, [
    externalAuthProviderId,
  ]);
}
