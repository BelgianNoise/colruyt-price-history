import type { Metric } from "@/lib/admin/metrics";

const PRIMARY_ORANGE = "#e0741f";
const DEAL_RED = "#f2686c";

export const METRIC_COLORS: Record<Metric, string> = {
  duration: PRIMARY_ORANGE,
  products: "#9aa7b8",
  prices: "#d56bae",
  promotions: "#d9a441",
  requests: "#5b9be0",
  failedRequests: DEAL_RED,
  cookieReloads: "#a08fd6",
  bandwidth: "#2fa9b5",
};

export const EXECUTIONS_COLOR = "#3fae78";
export const FAILED_COLOR = DEAL_RED;
export const ACCOUNTS_COLOR = PRIMARY_ORANGE;
