"use server";

import { refresh } from "next/cache";
import { requireAdmin } from "@/lib/admin/login";
import {
  storeSchema,
  type StoreValues,
} from "@/components/admin/store/store-form-schema";
import { query } from "@/lib/db";
import { DEFAULT_STORE_ID } from "@/lib/site";

export async function setStoreEnabled(storeId: string, enabled: boolean) {
  await requireAdmin();
  if (storeId === DEFAULT_STORE_ID && !enabled) {
    throw new Error("The site can't work without its default store");
  }
  await query(`UPDATE scraper.store SET enabled = $2 WHERE place_id = $1`, [
    storeId,
    enabled,
  ]);
  refresh();
}

export async function updateStore(storeId: string, values: StoreValues) {
  await requireAdmin();
  const store = storeSchema.parse(values);
  await query(
    `WITH store AS (
       UPDATE scraper.store
       SET name = $2, street = $3, postal_code = $4, city = $5, latitude = $6, longitude = $7,
           notes = nullif($8, '')
       WHERE place_id = $1
       RETURNING place_id
     )
     INSERT INTO site.store_settings (place_id, display_name, show_on_map)
     SELECT place_id, nullif($9, ''), $10 FROM store
     ON CONFLICT (place_id)
     DO UPDATE SET display_name = excluded.display_name, show_on_map = excluded.show_on_map`,
    [
      storeId,
      store.name,
      store.street,
      store.postalCode,
      store.city,
      store.latitude,
      store.longitude,
      store.notes,
      store.displayName,
      store.showOnMap,
    ],
  );
  refresh();
}

// Does nothing when the store already has an execution that is queued or running.
export async function startExecution(storeId: string) {
  await requireAdmin();
  await query(
    `INSERT INTO scraper.execution (place_id, trigger, status, started_at)
     SELECT place_id, 'manual', 'queued', NULL
     FROM scraper.store
     WHERE place_id = $1
       AND enabled
       AND NOT EXISTS (
         SELECT FROM scraper.execution
         WHERE place_id = $1 AND status IN ('queued', 'running')
       )`,
    [storeId],
  );
  refresh();
}
