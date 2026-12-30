import { createColumnHelper } from "@tanstack/react-table";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { StatusBadge } from "@/components/admin/status-badge";
import { EnabledSwitch } from "@/components/admin/stores/enabled-switch";
import { LastDays } from "@/components/admin/stores/last-days";
import { StartButton } from "@/components/admin/stores/start-button";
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
              <span className="font-semibold">{store.name}</span>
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
            <EnabledSwitch store={store} />
          ),
        }),
        helper.display({
          id: "start",
          cell: ({ row: { original: store } }) =>
            store.enabled && <StartButton store={store} />,
        }),
      ]),
    [t],
  );
}
