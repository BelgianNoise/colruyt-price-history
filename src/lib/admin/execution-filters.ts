import { z } from "zod";
import { ADMIN_EXECUTIONS_PATH } from "@/lib/admin/navigation";

export const EXECUTION_STATUSES = [
  "queued",
  "running",
  "success",
  "failed",
] as const;

// Anything unknown in the URL is left out.
export const executionFiltersSchema = z.object({
  store: z.string().optional().catch(undefined),
  status: z.enum(EXECUTION_STATUSES).optional().catch(undefined),
  page: z.coerce.number().int().min(1).catch(1),
});

export type ExecutionFilters = z.infer<typeof executionFiltersSchema>;

export function executionsHref({
  store,
  status,
  page = 1,
}: Partial<ExecutionFilters>): string {
  const params = new URLSearchParams();
  if (store) params.set("store", store);
  if (status) params.set("status", status);
  if (page > 1) params.set("page", String(page));
  return params.size > 0
    ? `${ADMIN_EXECUTIONS_PATH}?${params}`
    : ADMIN_EXECUTIONS_PATH;
}
