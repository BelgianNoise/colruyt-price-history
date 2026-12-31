import { formatDuration, formatMegabytes, formatNumber } from "@/lib/format";

export const METRICS = [
  "duration", // in seconds
  "products",
  "prices",
  "promotions",
  "requests",
  "failedRequests",
  "cookieReloads",
  "bandwidth", // in bytes
] as const;

export type Metric = (typeof METRICS)[number];
export type Metrics = Record<Metric, number | null>; // null: not known (yet)

export function formatMetric(metric: Metric, value: number): string {
  if (metric === "duration") return formatDuration(value);
  if (metric === "bandwidth") return formatMegabytes(value);
  return formatNumber(value);
}
