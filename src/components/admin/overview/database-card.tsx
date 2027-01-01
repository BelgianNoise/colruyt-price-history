import { useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { TitledCard } from "@/components/titled-card";
import type { DatabaseTable } from "@/lib/admin/database";
import { formatBytes, formatNumber } from "@/lib/format";

export function DatabaseCard({
  size,
  tables,
}: {
  size: number;
  tables: DatabaseTable[];
}) {
  const t = useTranslations("admin.overview");
  return (
    <TitledCard title={t("database")}>
      <p className="mb-2 text-2xl font-semibold">{formatBytes(size)}</p>
      <Table className="text-base tabular-nums [&_tr>:first-child]:pl-0 [&_tr>:last-child]:pr-0">
        <TableHeader>
          <TableRow>
            <TableHead className="text-muted-foreground">
              {t("table")}
            </TableHead>
            <TableHead className="text-right text-muted-foreground">
              {t("rows")}
            </TableHead>
            <TableHead className="text-right text-muted-foreground">
              {t("size")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tables.map((table) => (
            <TableRow key={table.name}>
              <TableHead scope="row">{table.name}</TableHead>
              <TableCell className="text-right">
                {formatNumber(table.rows)}
              </TableCell>
              <TableCell className="text-right">
                {formatBytes(table.size)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TitledCard>
  );
}
