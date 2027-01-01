"use client";

import { useRouter } from "next/navigation";
import { TablePagination } from "@/components/data-table/table-pagination";
import {
  executionsHref,
  type ExecutionFilters,
} from "@/lib/admin/execution-filters";

export function ExecutionPagination({
  filters,
  pageSize,
  total,
}: {
  filters: ExecutionFilters;
  pageSize: number;
  total: number;
}) {
  const router = useRouter();
  return (
    <TablePagination
      page={filters.page - 1}
      pageSize={pageSize}
      total={total}
      onPageChange={(page) =>
        router.push(executionsHref({ ...filters, page: page + 1 }))
      }
    />
  );
}
