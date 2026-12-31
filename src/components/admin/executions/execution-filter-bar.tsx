"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { CustomCombobox } from "@/components/forms/custom-combobox";
import { CustomSelect } from "@/components/forms/custom-select";
import {
  EXECUTION_STATUSES,
  executionsHref,
  type ExecutionFilters,
} from "@/lib/admin/execution-filters";

const ALL = "all";

export function ExecutionFilterBar({
  filters: { store, status },
  stores,
}: {
  filters: ExecutionFilters;
  stores: { id: string; name: string }[];
}) {
  const t = useTranslations("admin");
  const router = useRouter();

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <CustomCombobox
        label={t("executions.store")}
        placeholder={t("executions.all-stores")}
        emptyText={t("executions.no-stores")}
        items={stores.map(({ id, name }) => ({ value: id, label: name }))}
        value={store}
        onChange={(selected) =>
          router.push(executionsHref({ store: selected, status }))
        }
      />
      <CustomSelect
        label={t("executions.status")}
        items={[
          { value: ALL, label: t("executions.all-statuses") },
          ...EXECUTION_STATUSES.map((value) => ({
            value,
            label: t(`status.${value}`),
          })),
        ]}
        value={status ?? ALL}
        onChange={(selected) =>
          router.push(
            executionsHref({
              store,
              status: selected === ALL ? undefined : selected,
            }),
          )
        }
      />
    </div>
  );
}
