import { useTranslations } from "next-intl";
import { useOptimistic, useTransition } from "react";
import { CustomSwitch } from "@/components/custom-switch";
import { setStoreEnabled } from "@/lib/admin/store-actions";
import type { AdminStore } from "@/lib/admin/stores";
import { DEFAULT_STORE_ID } from "@/lib/site";

export function EnabledSwitch({ store }: { store: AdminStore }) {
  const t = useTranslations("admin.stores");
  const [enabled, setEnabled] = useOptimistic(store.enabled);
  const [, startTransition] = useTransition();
  return (
    <CustomSwitch
      checked={enabled}
      onCheckedChange={(checked) =>
        startTransition(async () => {
          setEnabled(checked);
          await setStoreEnabled(store.id, checked);
        })
      }
      disabled={store.id === DEFAULT_STORE_ID}
      aria-label={t("enabled-label", { store: store.name })}
    />
  );
}
