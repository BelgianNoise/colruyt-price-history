"use client";

import { useTranslations } from "next-intl";
import { ColorLabel } from "@/components/admin/color-label";
import { TimeBars } from "@/components/admin/time-bars";
import { Card } from "@/components/shadcn/card";
import type { StoreAverages } from "@/lib/admin/averages";
import { METRIC_COLORS } from "@/lib/admin/colors";
import { formatMetric, type Metric } from "@/lib/admin/metrics";
import { formatShortDay } from "@/lib/date-format";

export function MetricChart({
  metric,
  averages: { total, days },
}: {
  metric: Metric;
  averages: StoreAverages;
}) {
  const t = useTranslations("admin.metrics");
  const label = t(metric);
  const color = METRIC_COLORS[metric];
  return (
    <Card className="gap-1 px-4 text-base">
      <ColorLabel label={label} color={color} />
      <p className="mb-2 text-xl font-semibold">
        {formatMetric(metric, total[metric] ?? 0)}
      </p>
      <TimeBars
        steps={days.map(({ day, averages }) => ({
          date: day,
          [metric]: averages && averages[metric],
        }))}
        config={{ [metric]: { label, color } }}
        formatDate={formatShortDay}
        formatValue={(value) => formatMetric(metric, value)}
        isSmall
      />
    </Card>
  );
}
