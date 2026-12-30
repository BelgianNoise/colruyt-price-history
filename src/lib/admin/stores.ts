import "server-only";
import { describeCron } from "@/lib/admin/cron";
import { getDayStatuses, type DayStatus } from "@/lib/admin/executions";
import { requireAdmin } from "@/lib/admin/login";
import { query } from "@/lib/db";
import { readStores, type Store } from "@/lib/stores";

export type AdminStore = Store & {
  schedules: string[];
  lastDays: DayStatus[]; // empty: no executions
};

const DAYS_SHOWN = 14;

async function getSchedules(): Promise<Map<string, string[]>> {
  const rows = await query<{ storeId: string; crons: string[] }>(
    `SELECT place_id AS "storeId", array_agg(cron ORDER BY id) AS crons
     FROM scraper.schedule
     WHERE enabled
     GROUP BY place_id`,
  );
  return new Map(
    rows.map(({ storeId, crons }) => [storeId, crons.map(describeCron)]),
  );
}

const failedToday = ({ lastDays }: AdminStore) =>
  lastDays.at(-1)?.lastStatus === "failed";

export async function getAdminStores(): Promise<AdminStore[]> {
  await requireAdmin();
  const [stores, schedules, dayStatuses] = await Promise.all([
    readStores(),
    getSchedules(),
    getDayStatuses(DAYS_SHOWN),
  ]);
  return stores
    .map((store) => ({
      ...store,
      schedules: schedules.get(store.id) ?? [],
      lastDays: dayStatuses.get(store.id) ?? [],
    }))
    .sort(
      (a, b) =>
        Number(failedToday(b)) - Number(failedToday(a)) ||
        Number(b.enabled) - Number(a.enabled),
    );
}
