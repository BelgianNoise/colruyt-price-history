import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { StatusBadge } from "@/components/admin/status-badge";
import type { Execution } from "@/lib/admin/executions";
import { formatMetric, METRICS } from "@/lib/admin/metrics";
import { ADMIN_EXECUTIONS_PATH } from "@/lib/admin/navigation";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { formatShortDateTime } from "@/lib/date-format";

const helper = createColumnHelper<DataTableFeatures, Execution>();

export function useExecutionColumns({ showStore }: { showStore: boolean }) {
  const t = useTranslations("admin");
  return useMemo(
    () =>
      helper.columns([
        helper.accessor("startedAt", {
          header: t("executions.started"),
          cell: ({ row: { original: execution } }) => (
            <Link
              href={`${ADMIN_EXECUTIONS_PATH}/${execution.id}`}
              className="font-semibold after:absolute after:inset-0 hover:underline" // the whole row
            >
              {execution.startedAt
                ? formatShortDateTime(execution.startedAt)
                : t("executions.not-started")}
            </Link>
          ),
        }),
        ...(showStore
          ? [
              helper.accessor("storeName", {
                header: t("executions.store"),
                cell: ({ getValue }) => (
                  <p className="min-w-32 whitespace-normal">{getValue()}</p>
                ),
              }),
            ]
          : []),
        helper.accessor("status", {
          header: t("executions.status"),
          cell: ({ getValue }) => <StatusBadge status={getValue()} />,
        }),
        helper.accessor("trigger", {
          header: t("executions.trigger"),
          cell: ({ getValue }) => t(`trigger.${getValue()}`),
        }),
        ...METRICS.map((metric) =>
          helper.accessor(metric, {
            header: () => (
              <span className="ml-auto block w-min text-right whitespace-normal">
                {t(`metrics.${metric}`)}
              </span>
            ),
            cell: ({ getValue }) => {
              const value = getValue();
              return (
                <p className="text-right tabular-nums">
                  {value !== null && formatMetric(metric, value)}
                </p>
              );
            },
          }),
        ),
      ]),
    [t, showStore],
  );
}
