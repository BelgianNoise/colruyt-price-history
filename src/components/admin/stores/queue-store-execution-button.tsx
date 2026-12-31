"use client";

import { PlayIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { Button } from "@/components/shadcn/button";
import { startExecution } from "@/lib/admin/store-actions";

export function QueueStoreExecutionButton({
  storeId,
  storeName,
  isBusy,
}: {
  storeId: string;
  storeName: string;
  isBusy: boolean; // an execution is queued or running
}) {
  const t = useTranslations("admin.stores");
  const [isPending, startTransition] = useTransition();
  return (
    <Button
      variant="outline"
      onClick={() => startTransition(() => startExecution(storeId))}
      disabled={isPending || isBusy}
      aria-label={t("start-label", { store: storeName })}
      className="relative h-10 px-3.5 text-base disabled:pointer-events-auto"
    >
      <PlayIcon />
      {t("start")}
    </Button>
  );
}
