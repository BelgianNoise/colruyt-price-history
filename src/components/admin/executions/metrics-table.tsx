import { useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { formatMetric, METRICS, type Metrics } from "@/lib/admin/metrics";

export function MetricsTable({
  metrics,
  averages,
}: {
  metrics: Metrics;
  averages: Metrics;
}) {
  const t = useTranslations("admin");
  return (
    <Table className="text-base tabular-nums [&_tr>:first-child]:pl-0 [&_tr>:last-child]:pr-0">
      <TableHeader>
        <TableRow>
          <TableHead />
          <TableHead className="text-right text-muted-foreground">
            {t("execution.this-one")}
          </TableHead>
          <TableHead className="text-right text-muted-foreground">
            {t("execution.average")}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {METRICS.map((metric) => {
          const value = metrics[metric];
          const average = averages[metric];
          return (
            <TableRow key={metric}>
              <TableHead scope="row">{t(`metrics.${metric}`)}</TableHead>
              <TableCell className="text-right font-medium">
                {value !== null && formatMetric(metric, value)}
              </TableCell>
              <TableCell className="text-right text-muted-foreground">
                {average !== null && formatMetric(metric, average)}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
