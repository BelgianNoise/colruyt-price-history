import Link from "next/link";
import { useTranslations } from "next-intl";
import { DetailRows } from "@/components/detail-rows";
import type { Execution } from "@/lib/admin/executions";
import { ADMIN_STORES_PATH } from "@/lib/admin/navigation";
import { formatTime } from "@/lib/date-format";

export function ExecutionDetails({ execution }: { execution: Execution }) {
  const t = useTranslations("admin");
  const formatMoment = (moment: Date | null) =>
    moment ? formatTime(moment) : t("executions.not-started");
  return (
    <DetailRows
      rows={[
        [
          t("executions.store"),
          <Link
            key="store"
            href={`${ADMIN_STORES_PATH}/${execution.storeId}`}
            className="underline underline-offset-3"
          >
            {execution.storeName}
          </Link>,
        ],
        [t("execution.trigger"), t(`trigger.${execution.trigger}`)],
        [t("execution.queued"), formatMoment(execution.queuedAt)],
        [t("executions.started"), formatMoment(execution.startedAt)],
        [t("execution.finished"), formatMoment(execution.finishedAt)],
        [
          t("execution.output"),
          <span key="output" className="wrap-anywhere">
            {execution.outputKey ?? t("execution.no-output")}
          </span>,
        ],
      ]}
    />
  );
}
