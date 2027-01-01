"use client";

import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import { useEffect } from "react";
import { SortButton } from "@/components/data-table/sort-button";
import { TablePagination } from "@/components/data-table/table-pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import {
  dataTableFeatures,
  type DataTableFeatures,
} from "@/lib/data-table-features";

const ROWS_PER_PAGE = 25;

const ARIA_SORT = { asc: "ascending", desc: "descending" } as const;

export function DataTable<Row extends RowData>({
  columns,
  rows,
  hasPagination = true,
}: {
  columns: ColumnDef<DataTableFeatures, Row>[]; // stable between renders, just like rows
  rows: Row[];
  hasPagination?: boolean;
}) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data: rows,
    initialState: { pagination: { pageIndex: 0, pageSize: ROWS_PER_PAGE } },
    manualPagination: !hasPagination,
    enableSorting: hasPagination,
    autoResetPageIndex: false, // it also goes back when the same rows get new data
  });
  const { setPageIndex } = table;
  const { sorting } = table.state;
  useEffect(() => setPageIndex(0), [setPageIndex, rows.length, sorting]);

  return (
    <>
      <div className="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={sorted ? ARIA_SORT[sorted] : undefined}
                      className="h-12 px-3 text-muted-foreground"
                    >
                      {header.column.getCanSort() ? (
                        <SortButton
                          sorted={sorted}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <table.FlexRender header={header} />
                        </SortButton>
                      ) : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} className="relative">
                {row.getAllCells().map((cell) => (
                  <TableCell key={cell.id} className="h-13 px-3">
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {hasPagination && (
        <TablePagination
          page={table.state.pagination.pageIndex}
          pageSize={ROWS_PER_PAGE}
          total={rows.length}
          onPageChange={setPageIndex}
        />
      )}
    </>
  );
}
