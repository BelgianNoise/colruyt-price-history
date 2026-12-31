"use client";

import { useExecutionColumns } from "@/components/admin/executions/use-execution-columns";
import { DataTable } from "@/components/data-table/data-table";
import type { Execution } from "@/lib/admin/executions";

export function ExecutionsTable({
  executions,
  showStore: showStore = true,
}: {
  executions: Execution[];
  showStore?: boolean;
}) {
  const columns = useExecutionColumns({ showStore });
  return (
    <DataTable columns={columns} rows={executions} hasPagination={false} />
  );
}
