import "server-only";
import { cache } from "react";
import { describeCron } from "@/lib/admin/cron";
import { getDayStatuses, type DayStatus } from "@/lib/admin/executions";
import { requireAdmin } from "@/lib/admin/login";
import { query } from "@/lib/db";
import { DEFAULT_STORE_ID } from "@/lib/site";
import { readStores, type Store } from "@/lib/stores";

export type AdminStore = Store & {
  schedules: string[];
  lastDays: DayStatus[]; // empty: no executions
  isBusy: boolean; // an execution is queued or running
};

export type StoreDetails = {
  id: string;
  name: string;
  displayName: string | null; // null: the site shows the name
  enabled: boolean;
  street: string;
  postalCode: string;
  city: string;
  latitude: number;
  longitude: number;
  notes: string | null;
  showOnMap: boolean;
  userCount: number;
  isBusy: boolean;
  createdAt: Date;
  updatedAt: Date;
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
    .map((store) => {
      const lastDays = dayStatuses.get(store.id) ?? [];
      return {
        ...store,
        schedules: schedules.get(store.id) ?? [],
        lastDays,
        isBusy: lastDays.some(
          ({ lastStatus }) =>
            lastStatus === "queued" || lastStatus === "running",
        ),
      };
    })
    .sort(
      (a, b) =>
        Number(b.id === DEFAULT_STORE_ID) - Number(a.id === DEFAULT_STORE_ID) ||
        Number(failedToday(b)) - Number(failedToday(a)) ||
        Number(b.enabled) - Number(a.enabled),
    );
}

export const getStoreDetails = cache(
  async (id: string): Promise<StoreDetails | null> => {
    await requireAdmin();
    const [store] = await query<StoreDetails>(
      `SELECT s.place_id AS id, s.name, settings.display_name AS "displayName", s.enabled, s.street,
              s.postal_code AS "postalCode", s.city, s.latitude, s.longitude, s.notes,
              coalesce(settings.show_on_map, false) AS "showOnMap",
              (SELECT count(*)::int FROM site.user WHERE selected_place_id = s.place_id) AS "userCount",
              EXISTS (
                SELECT FROM scraper.execution
                WHERE place_id = s.place_id AND status IN ('queued', 'running')
              ) AS "isBusy",
              s.created_at AS "createdAt", s.updated_at AS "updatedAt"
       FROM scraper.store s
       LEFT JOIN site.store_settings settings ON settings.place_id = s.place_id
       WHERE s.place_id = $1`,
      [id],
    );
    return store ?? null;
  },
);

export async function getStoresWithExecutions(): Promise<
  { id: string; name: string }[]
> {
  await requireAdmin();
  return query(
    `SELECT s.place_id AS id, coalesce(settings.display_name, s.name) AS name
     FROM scraper.store s
     LEFT JOIN site.store_settings settings ON settings.place_id = s.place_id
     WHERE EXISTS (SELECT FROM scraper.execution WHERE place_id = s.place_id)
     ORDER BY name`,
  );
}
