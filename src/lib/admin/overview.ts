import "server-only";
import { utcDay, utcMonth } from "d3-time";
import { io } from "next/cache";
import { getLastDays } from "@/lib/admin/executions";
import { requireAdmin } from "@/lib/admin/login";
import type { OverviewPeriod } from "@/lib/admin/overview-period";
import { query } from "@/lib/db";
import { TIME_ZONE } from "@/lib/site";

const STEP = { "30-days": "day", all: "month" } as const;

export type Totals = {
  requests: number; // without the failed ones, just like the executions
  failedRequests: number;
  bandwidth: number;
  prices: number;
  executions: number;
  failedExecutions: number;
};

export type Averages = {
  requestsPerDay: number | null;
  failedRequestsPerDay: number | null;
  bandwidthPerDay: number | null;
  duration: number | null;
  prices: number | null;
};

export type ExecutionTotals = {
  averages: Averages;
  total: Totals;
  steps: (Totals & { date: string })[];
};

export type Accounts = {
  total: number;
  added: number; // in the period
  steps: { date: string; accounts: number }[];
};

// Every day of the period, or the first day of every month since the first one.
function getDates(period: OverviewPeriod, first?: string): string[] {
  if (period === "30-days") return getLastDays(30);
  if (!first) return [];
  const [today] = getLastDays(1);
  return utcMonth
    .range(new Date(first), utcDay.offset(new Date(today), 1))
    .map((month) => month.toISOString().slice(0, 10));
}

export async function getExecutionTotals(
  period: OverviewPeriod,
): Promise<ExecutionTotals> {
  await requireAdmin();
  await io();
  // One row per day or month, and first the one with date null for all of them together.
  const [all, ...rows] = await query<
    Totals & { date: string | null; averages: Averages }
  >(
    `SELECT date,
            coalesce(sum(requests - failed_requests), 0)::float8 AS requests,
            coalesce(sum(failed_requests), 0)::float8 AS "failedRequests",
            coalesce(sum(bandwidth_bytes), 0)::float8 AS bandwidth,
            coalesce(sum(prices), 0)::float8 AS prices,
            (count(*) FILTER (WHERE status = 'success'))::int AS executions,
            (count(*) FILTER (WHERE status = 'failed'))::int AS "failedExecutions",
            json_build_object(
              'requestsPerDay', sum(requests)::float8 / count(DISTINCT day),
              'failedRequestsPerDay', sum(failed_requests)::float8 / count(DISTINCT day),
              'bandwidthPerDay', sum(bandwidth_bytes) / count(DISTINCT day),
              'duration', avg(extract(epoch FROM duration)) FILTER (WHERE status = 'success'),
              'prices', avg(prices) FILTER (WHERE status = 'success')
            ) AS averages
     FROM (
       SELECT *, date_trunc($1, day)::date::text AS date
       FROM scraper.execution, date_trunc('day', queued_at AT TIME ZONE '${TIME_ZONE}') AS day
       WHERE status IN ('success', 'failed') AND ($2::timestamp IS NULL OR day >= $2)
     ) e
     GROUP BY ROLLUP (date)
     ORDER BY date NULLS FIRST`,
    [STEP[period], period === "all" ? null : getDates(period)[0]],
  );
  const { averages, ...total } = all;
  return {
    averages,
    total,
    steps: getDates(period, rows[0]?.date ?? undefined).map((date) => ({
      requests: 0,
      failedRequests: 0,
      bandwidth: 0,
      prices: 0,
      executions: 0,
      failedExecutions: 0,
      ...rows.find((row) => row.date === date),
      date,
    })),
  };
}

export async function getAccounts(period: OverviewPeriod): Promise<Accounts> {
  await requireAdmin();
  await io();
  const rows = await query<{ date: string; count: number }>(
    `SELECT date_trunc($1, created_at AT TIME ZONE '${TIME_ZONE}')::date::text AS date, count(*)::int AS count
     FROM site.user
     GROUP BY 1
     ORDER BY 1`,
    [STEP[period]],
  );
  const dates = getDates(period, rows[0]?.date);
  const countUntil = (date: string) =>
    rows.reduce((sum, row) => (row.date <= date ? sum + row.count : sum), 0);
  return {
    total: rows.reduce((sum, { count }) => sum + count, 0),
    added: rows.reduce(
      (sum, row) => (row.date >= dates[0] ? sum + row.count : sum),
      0,
    ),
    steps: dates.map((date) => ({ date, accounts: countUntil(date) })),
  };
}
