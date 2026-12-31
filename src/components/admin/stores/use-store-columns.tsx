import { createColumnHelper } from "@tanstack/react-table";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { StatusBadge } from "@/components/admin/status-badge";
import { StoreEnabledSwitch } from "@/components/admin/stores/store-enabled-switch";
import { LastDays } from "@/components/admin/stores/last-days";
import { QueueStoreExecutionButton } from "@/components/admin/stores/queue-store-execution-button";
import { ADMIN_STORES_PATH } from "@/lib/admin/navigation";
import type { AdminStore } from "@/lib/admin/stores";
import type { DataTableFeatures } from "@/lib/data-table-features";

const helper = createColumnHelper<DataTableFeatures, AdminStore>();

export function useStoreColumns() {
  const t = useTranslations("admin.stores");
  return useMemo(
    () =>
      helper.columns([
        helper.accessor("name", {
          header: t("store"),
          cell: ({ row: { original: store } }) => (
            <>
              <Link
                href={`${ADMIN_STORES_PATH}/${store.id}`}
                className="font-semibold after:absolute after:inset-0 hover:underline" // the whole row
              >
                {store.name}
              </Link>
              {" - "}
              <span className="text-muted-foreground">{store.id}</span>
            </>
          ),
        }),
        helper.accessor(
          (store) => store.lastDays.at(-1)?.lastStatus ?? undefined,
          {
            id: "today",
            sortUndefined: "last",
            header: t("today"),
            cell: ({ getValue }) => {
              const status = getValue();
              return status && <StatusBadge status={status} />;
            },
          },
        ),
        helper.accessor((store) => store.schedules[0], {
          id: "schedule",
          sortUndefined: "last",
          header: t("schedule"),
          cell: ({ row: { original: store } }) =>
            store.schedules.length > 0 ? (
              store.schedules.map((schedule) => (
                <p key={schedule}>{schedule}</p>
              ))
            ) : (
              <span className="text-muted-foreground">{t("no-schedule")}</span>
            ),
        }),
        helper.accessor("lastDays", {
          header: t("last-days"),
          enableSorting: false,
          cell: ({ getValue }) => <LastDays days={getValue()} />,
        }),
        helper.accessor("enabled", {
          header: t("enabled"),
          cell: ({ row: { original: store } }) => (
            <StoreEnabledSwitch
              storeId={store.id}
              storeName={store.name}
              enabled={store.enabled}
            />
          ),
        }),
        helper.display({
          id: "start",
          cell: ({ row: { original: store } }) =>
            store.enabled && (
              <QueueStoreExecutionButton
                storeId={store.id}
                storeName={store.name}
                isBusy={store.isBusy}
              />
            ),
        }),
      ]),
    [t],
  );
}
