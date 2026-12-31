import "server-only";
import { io } from "next/cache";
import { getNextCronRun } from "@/lib/admin/cron";
import { requireAdmin } from "@/lib/admin/login";
import { query } from "@/lib/db";

export type Schedule = {
  id: string;
  cron: string;
  timeZone: string;
  enabled: boolean;
  nextRun: Date | null; // null: the cron is not valid
  lastTriggeredAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export async function getStoreSchedules(storeId: string): Promise<Schedule[]> {
  await requireAdmin();
  const schedules = await query<Omit<Schedule, "nextRun">>(
    `SELECT id, cron, timezone AS "timeZone", enabled, last_triggered_at AS "lastTriggeredAt",
            created_at AS "createdAt", updated_at AS "updatedAt"
     FROM scraper.schedule
     WHERE place_id = $1
     ORDER BY id`,
    [storeId],
  );
  await io();
  return schedules.map((schedule) => ({
    ...schedule,
    nextRun: getNextCronRun(schedule.cron, schedule.timeZone),
  }));
}
