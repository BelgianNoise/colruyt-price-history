import "server-only";
import { utcDay } from "d3-time";
import { io } from "next/cache";
import { cache } from "react";
import {
  EXECUTION_STATUSES,
  type ExecutionFilters,
} from "@/lib/admin/execution-filters";
import { requireAdmin } from "@/lib/admin/login";
import { METRICS, type Metric, type Metrics } from "@/lib/admin/metrics";
import { query } from "@/lib/db";
import { TIME_ZONE } from "@/lib/site";

export type ExecutionStatus = (typeof EXECUTION_STATUSES)[number];

export type Execution = Metrics & {
  id: string;
  storeId: string;
  storeName: string;
  trigger: "cron" | "manual";
  status: ExecutionStatus;
  queuedAt: Date;
  startedAt: Date | null; // null: still queued
  finishedAt: Date | null;
  error: string | null;
  outputKey: string | null; // of the file with everything that was scraped
};

export function isBusy({ status }: Execution): boolean {
  return status === "queued" || status === "running";
}

export type DayStatus = {
  day: string;
  lastStatus: ExecutionStatus | null; // null: no execution that day
  hasFailed: boolean; // also when a later execution succeeded
};

// The last days in Belgium as "2026-12-30", today last. Swedish dates (sv-SE) are written that way.
export function getLastDays(count: number): string[] {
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

const METRIC_SQL: Record<Metric, string> = {
  duration: "extract(epoch FROM coalesce(duration, now() - started_at))",
  products: "products",
  prices: "prices",
  promotions: "promotions",
  requests: "requests",
  failedRequests: "failed_requests",
  cookieReloads: "cookie_reloads",
  bandwidth: "bandwidth_bytes",
};

export function selectMetrics(aggregate: "avg" | "" = ""): string {
  return METRICS.map(
    (metric) => `${aggregate}(${METRIC_SQL[metric]})::float8 AS "${metric}"`,
  ).join(", ");
}

const SELECT_EXECUTION = `
  SELECT e.id, e.place_id AS "storeId", coalesce(settings.display_name, s.name) AS "storeName",
         e.trigger, e.status, e.queued_at AS "queuedAt", e.started_at AS "startedAt",
         e.finished_at AS "finishedAt", e.error, e.output_key AS "outputKey", ${selectMetrics()}
  FROM scraper.execution e
  JOIN scraper.store s ON s.place_id = e.place_id
  LEFT JOIN site.store_settings settings ON settings.place_id = e.place_id`;

export async function getExecutions(
  { store, status, page }: ExecutionFilters,
  pageSize: number,
): Promise<Execution[]> {
  await requireAdmin();
  return query<Execution>(
    `${SELECT_EXECUTION}
     WHERE ($1::text IS NULL OR e.place_id = $1) AND ($2::text IS NULL OR e.status = $2)
     ORDER BY e.id DESC
     LIMIT $3 OFFSET $4`,
    [store, status, pageSize, (page - 1) * pageSize],
  );
}

export async function countExecutions({
  store,
  status,
}: ExecutionFilters): Promise<number> {
  await requireAdmin();
  const [{ count }] = await query<{ count: number }>(
    `SELECT count(*)::int AS count
     FROM scraper.execution
     WHERE ($1::text IS NULL OR place_id = $1) AND ($2::text IS NULL OR status = $2)`,
    [store, status],
  );
  return count;
}

export const getExecution = cache(
  async (id: string): Promise<Execution | null> => {
    await requireAdmin();
    if (!/^\d{1,18}$/.test(id)) return null;
    const [execution] = await query<Execution>(
      `${SELECT_EXECUTION} WHERE e.id = $1`,
      [id],
    );
    return execution ?? null;
  },
);
