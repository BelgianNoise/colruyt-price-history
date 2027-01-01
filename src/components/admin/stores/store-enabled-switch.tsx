import { useTranslations } from "next-intl";
import { useOptimistic, useTransition } from "react";
import { CustomSwitch } from "@/components/forms/custom-switch";
import { setStoreEnabled } from "@/lib/admin/store-actions";
import { DEFAULT_STORE_ID } from "@/lib/site";

export function StoreEnabledSwitch({
  storeId,
  storeName,
  enabled,
}: {
  storeId: string;
  storeName: string;
  enabled: boolean;
}) {
  const t = useTranslations("admin.stores");
  const [checked, setChecked] = useOptimistic(enabled);
  const [, startTransition] = useTransition();
  return (
    <CustomSwitch
      checked={checked}
      onCheckedChange={(newChecked) =>
        startTransition(async () => {
          setChecked(newChecked);
          await setStoreEnabled(storeId, newChecked);
        })
      }
      disabled={storeId === DEFAULT_STORE_ID}
      aria-label={t("enabled-label", { store: storeName })}
    />
  );
}
