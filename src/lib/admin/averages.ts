import "server-only";
import { io } from "next/cache";
import {
  getLastDays,
  selectMetrics,
  type Execution,
} from "@/lib/admin/executions";
import { requireAdmin } from "@/lib/admin/login";
import type { Metrics } from "@/lib/admin/metrics";
import { query } from "@/lib/db";
import { TIME_ZONE } from "@/lib/site";

export const AVERAGE_DAYS = 14;

export type StoreAverages = {
  total: Metrics;
  days: { day: string; averages: Metrics | null }[];
};

// null: no execution of the store succeeded in the last days
export async function getStoreAverages(
  storeId: string,
): Promise<StoreAverages | null> {
  await requireAdmin();
  await io();
  const days = getLastDays(AVERAGE_DAYS);
  // One row per day, and one with day null for all days together.
  const rows = await query<Metrics & { day: string | null }>(
    `SELECT day, ${selectMetrics("avg")}
     FROM (
       SELECT *, (queued_at AT TIME ZONE '${TIME_ZONE}')::date::text AS day
       FROM scraper.execution
       WHERE place_id = $1
         AND status = 'success'
         AND queued_at >= $2::timestamp AT TIME ZONE '${TIME_ZONE}'
     ) e
     GROUP BY ROLLUP (day)`,
    [storeId, days[0]],
  );
  const total = rows.find(({ day }) => day === null);
  if (!total || rows.length === 1) return null;
  return {
    total,
    days: days.map((day) => ({
      day,
      averages: rows.find((row) => row.day === day) ?? null,
    })),
  };
}

// The averages of the store in the days before this execution, to compare it with.
export async function getAveragesBefore({
  id,
  storeId,
  queuedAt,
}: Execution): Promise<Metrics> {
  await requireAdmin();
  const [averages] = await query<Metrics>(
    `SELECT ${selectMetrics("avg")}
     FROM scraper.execution
     WHERE place_id = $1
       AND status = 'success'
       AND id < $2
       AND queued_at >= $3::timestamptz - make_interval(days => ${AVERAGE_DAYS})`,
    [storeId, id, queuedAt],
  );
  return averages;
}
