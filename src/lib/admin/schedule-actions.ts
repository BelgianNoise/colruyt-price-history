"use server";

import { refresh } from "next/cache";
import { requireAdmin } from "@/lib/admin/login";
import {
  scheduleSchema,
  type ScheduleValues,
} from "@/components/admin/store/schedule-form-schema";
import { query } from "@/lib/db";

export async function createSchedule(storeId: string, values: ScheduleValues) {
  await requireAdmin();
  const { cron, timeZone, enabled } = scheduleSchema.parse(values);
  await query(
    `INSERT INTO scraper.schedule (place_id, cron, timezone, enabled)
     VALUES ($1, $2, $3, $4)`,
    [storeId, cron, timeZone, enabled],
  );
  refresh();
}

export async function updateSchedule(
  scheduleId: string,
  values: ScheduleValues,
) {
  await requireAdmin();
  const { cron, timeZone, enabled } = scheduleSchema.parse(values);
  await query(
    `UPDATE scraper.schedule
     SET cron = $2, timezone = $3, enabled = $4
     WHERE id = $1`,
    [scheduleId, cron, timeZone, enabled],
  );
  refresh();
}

export async function deleteSchedule(scheduleId: string) {
  await requireAdmin();
  await query(`DELETE FROM scraper.schedule WHERE id = $1`, [scheduleId]);
  refresh();
}
