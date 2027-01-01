"use client";

import { SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useStoreColumns } from "@/components/admin/stores/use-store-columns";
import { DataTable } from "@/components/data-table/data-table";
import { CustomSelect } from "@/components/forms/custom-select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/shadcn/input-group";
import { findStores } from "@/components/store-picker/find-stores";
import type { AdminStore } from "@/lib/admin/stores";

const FILTERS = {
  all: () => true,
  enabled: (store: AdminStore) => store.enabled,
  disabled: (store: AdminStore) => !store.enabled,
  "failed-today": (store: AdminStore) =>
    store.lastDays.at(-1)?.lastStatus === "failed",
};
type Filter = keyof typeof FILTERS;
const FILTER_KEYS = Object.keys(FILTERS) as Filter[];

export function StoresTable({ stores }: { stores: AdminStore[] }) {
  const t = useTranslations("admin.stores");
  const columns = useStoreColumns();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const found = useMemo(
    () => findStores(stores.filter(FILTERS[filter]), search),
    [stores, filter, search],
  );

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        <InputGroup className="h-11 max-w-90">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label={t("search-label")}
            placeholder={t("search-placeholder")}
            className="h-full md:text-base"
          />
        </InputGroup>
        <CustomSelect
          label={t("filter-label")}
          items={FILTER_KEYS.map((key) => ({
            value: key,
            label: t(`filter.${key}`),
          }))}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <DataTable columns={columns} rows={found} />
    </>
  );
}
