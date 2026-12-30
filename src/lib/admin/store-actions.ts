"use server";

import { refresh } from "next/cache";
import { requireAdmin } from "@/lib/admin/login";
import { query } from "@/lib/db";
import { DEFAULT_STORE_ID } from "@/lib/site";

// The public site follows within 15 minutes, when its list of stores is read again.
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
