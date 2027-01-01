"use client";

import { useTranslations } from "next-intl";
import { StoreEnabledSwitch } from "@/components/admin/stores/store-enabled-switch";
import { QueueStoreExecutionButton } from "@/components/admin/stores/queue-store-execution-button";
import type { StoreDetails } from "@/lib/admin/stores";

export function StoreHeader({ store }: { store: StoreDetails }) {
  const t = useTranslations("admin");
  const name = store.displayName ?? store.name;
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      <h1 className="mr-auto text-3xl font-semibold">
        {name}{" "}
        <span className="font-normal text-muted-foreground">- {store.id}</span>
      </h1>
      <label className="flex h-10 items-center gap-2.5 rounded-lg border bg-card px-3.5 font-medium">
        <StoreEnabledSwitch
          storeId={store.id}
          storeName={name}
          enabled={store.enabled}
        />
        {t("stores.enabled")}
      </label>
      {store.enabled && (
        <QueueStoreExecutionButton
          storeId={store.id}
          storeName={name}
          isBusy={store.isBusy}
        />
      )}
    </div>
  );
}
