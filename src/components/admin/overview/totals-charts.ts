import { EXECUTIONS_COLOR, METRIC_COLORS } from "@/lib/admin/colors";
import { formatBytes, formatNumber } from "@/lib/format";

export type TotalsChart = {
  key: "requests" | "bandwidth" | "prices" | "executions";
  failedKey?: "failedRequests" | "failedExecutions"; // shown on top of the others
  color: string;
  formatValue: (value: number) => string;
};

export const TOTALS_CHARTS: TotalsChart[] = [
  {
    key: "requests",
    failedKey: "failedRequests",
    color: METRIC_COLORS.requests,
    formatValue: formatNumber,
  },
  {
    key: "bandwidth",
    color: METRIC_COLORS.bandwidth,
    formatValue: formatBytes,
  },
  { key: "prices", color: METRIC_COLORS.prices, formatValue: formatNumber },
  {
    key: "executions",
    failedKey: "failedExecutions",
    color: EXECUTIONS_COLOR,
    formatValue: formatNumber,
  },
];
