import { PlayIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { Button } from "@/components/shadcn/button";
import { startExecution } from "@/lib/admin/store-actions";
import type { AdminStore } from "@/lib/admin/stores";

export function StartButton({ store }: { store: AdminStore }) {
  const t = useTranslations("admin.stores");
  const [isPending, startTransition] = useTransition();
  const isActive = store.lastDays.some(
    ({ lastStatus }) => lastStatus === "queued" || lastStatus === "running",
  );
  return (
    <Button
      variant="outline"
      onClick={() => startTransition(() => startExecution(store.id))}
      disabled={isPending || isActive}
      aria-label={t("start-label", { store: store.name })}
      className="h-10 px-3.5 text-base"
    >
      <PlayIcon />
      {t("start")}
    </Button>
  );
}
