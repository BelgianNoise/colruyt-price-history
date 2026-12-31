import { StatusBadge } from "@/components/admin/status-badge";
import { QueueStoreExecutionButton } from "@/components/admin/stores/queue-store-execution-button";
import type { Execution } from "@/lib/admin/executions";
import type { StoreDetails } from "@/lib/admin/stores";

export function ExecutionHeader({
  title,
  execution,
  store,
}: {
  title: string;
  execution: Execution;
  store: StoreDetails | null;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <StatusBadge status={execution.status} />
      {execution.status === "failed" && store?.enabled && (
        <div className="ml-auto">
          <QueueStoreExecutionButton
            storeId={store.id}
            storeName={execution.storeName}
            isBusy={store.isBusy}
          />
        </div>
      )}
    </div>
  );
}
