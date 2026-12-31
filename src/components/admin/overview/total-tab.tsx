import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ColorLabel } from "@/components/admin/color-label";
import type { TotalsChart } from "@/components/admin/overview/totals-charts";
import { ToggleGroupItem } from "@/components/shadcn/toggle-group";
import type { Totals } from "@/lib/admin/overview";

export function TotalTab({
  chart,
  total,
}: {
  chart: TotalsChart;
  total: Totals;
}) {
  const t = useTranslations("admin.overview");
  const { key, failedKey, color, formatValue } = chart;
  const failedCount = failedKey ? total[failedKey] : 0;
  return (
    <ToggleGroupItem
      value={key}
      style={{ "--color": color } as CSSProperties}
      className="h-auto flex-col items-start justify-start gap-1 rounded-none! border-b-2 border-transparent px-4! py-3.5 aria-pressed:border-(--color)"
    >
      <ColorLabel label={t(`total.${key}`)} color={color} />
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl font-semibold">
          {formatValue(total[key] + failedCount)}
        </span>
        {failedCount > 0 && (
          <span className="text-muted-foreground">
            {t("failed", { count: failedCount })}
          </span>
        )}
      </span>
    </ToggleGroupItem>
  );
}
