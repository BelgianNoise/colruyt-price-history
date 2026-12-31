"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { TotalTab } from "@/components/admin/overview/total-tab";
import { TOTALS_CHARTS } from "@/components/admin/overview/totals-charts";
import { TimeBars } from "@/components/admin/time-bars";
import { Card } from "@/components/shadcn/card";
import { ToggleGroup } from "@/components/shadcn/toggle-group";
import { FAILED_COLOR } from "@/lib/admin/colors";
import type { ExecutionTotals } from "@/lib/admin/overview";
import type { OverviewPeriod } from "@/lib/admin/overview-period";
import { formatMonth, formatShortDay } from "@/lib/date-format";

export function TotalsSection({
  period,
  totals: { total, steps },
}: {
  period: OverviewPeriod;
  totals: ExecutionTotals;
}) {
  const t = useTranslations("admin");
  const [selected, setSelected] = useState(TOTALS_CHARTS[0]);
  const { key, failedKey, color, formatValue } = selected;

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-lg font-semibold">{t("overview.totals")}</h2>
      <Card className="gap-0 py-0 text-base">
        <ToggleGroup
          spacing={0}
          aria-label={t("overview.totals")}
          value={[key]}
          onValueChange={([key]) =>
            setSelected(
              TOTALS_CHARTS.find((chart) => chart.key === key) ?? selected,
            )
          }
          className="grid w-full grid-cols-2 items-stretch rounded-none border-b lg:grid-cols-4"
        >
          {TOTALS_CHARTS.map((chart) => (
            <TotalTab key={chart.key} chart={chart} total={total} />
          ))}
        </ToggleGroup>
        <div className="p-4">
          <p className="mb-3 text-muted-foreground">
            {t(`overview.steps.${period}`)}
          </p>
          <TimeBars
            steps={steps}
            config={{
              [key]: { label: t("status.success"), color },
              ...(failedKey && {
                [failedKey]: { label: t("status.failed"), color: FAILED_COLOR },
              }),
            }}
            formatDate={period === "all" ? formatMonth : formatShortDay}
            formatValue={formatValue}
          />
        </div>
      </Card>
    </section>
  );
}
