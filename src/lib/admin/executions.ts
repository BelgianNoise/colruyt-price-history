import "server-only";
import { utcDay } from "d3-time";
import { io } from "next/cache";
import { requireAdmin } from "@/lib/admin/login";
import { query } from "@/lib/db";
import { TIME_ZONE } from "@/lib/site";

export type ExecutionStatus = "queued" | "running" | "success" | "failed";

export type DayStatus = {
  day: string;
  lastStatus: ExecutionStatus | null; // null: no execution that day
  hasFailed: boolean; // also when a later execution succeeded
};

// The last days in Belgium as "2026-12-30", today last. Swedish dates (sv-SE) are written that way.
function getLastDays(count: number): string[] {
  const today = new Date(
    new Date().toLocaleDateString("sv-SE", { timeZone: TIME_ZONE }),
  );
  return utcDay
    .range(utcDay.offset(today, 1 - count), utcDay.offset(today, 1))
    .map((day) => day.toISOString().slice(0, 10));
}

// The status of each of the last days, today last. Only for stores with an execution.
export async function getDayStatuses(
  dayCount: number,
): Promise<Map<string, DayStatus[]>> {
  await requireAdmin();
  await io(); // Next.js asks for this before reading the current date, makes the query way less complex
  const days = getLastDays(dayCount);
  const rows = await query<DayStatus & { storeId: string }>(
    `SELECT place_id AS "storeId",
            (queued_at AT TIME ZONE '${TIME_ZONE}')::date::text AS day,
            (array_agg(status ORDER BY queued_at DESC, id DESC))[1] AS "lastStatus",
            bool_or(status = 'failed') AS "hasFailed"
     FROM scraper.execution
     WHERE queued_at >= $1::timestamp AT TIME ZONE '${TIME_ZONE}'
     GROUP BY 1, 2`,
    [days[0]],
  );
  const byStore = Map.groupBy(rows, ({ storeId }) => storeId);
  return new Map(
    [...byStore].map(([storeId, statuses]) => [
      storeId,
      days.map(
        (day) =>
          statuses.find((status) => status.day === day) ?? {
            day,
            lastStatus: null,
            hasFailed: false,
          },
      ),
    ]),
  );
}
