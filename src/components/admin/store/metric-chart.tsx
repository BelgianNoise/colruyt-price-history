"use client";

import { useTranslations } from "next-intl";
import { Bar, BarChart, XAxis } from "recharts";
import { Card } from "@/components/shadcn/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/shadcn/chart";
import type { StoreAverages } from "@/lib/admin/averages";
import { formatMetric, type Metric } from "@/lib/admin/metrics";
import { formatShortDay } from "@/lib/date-format";

const COLORS: Record<Metric, string> = {
  duration: "#e0741f",
  products: "#9aa7b8",
  prices: "#d56bae",
  promotions: "#d9a441",
  requests: "#5b9be0",
  failedRequests: "#f2686c",
  cookieReloads: "#a08fd6",
  bandwidth: "#2fa9b5",
};

export function MetricChart({
  metric,
  averages: { total, days },
}: {
  metric: Metric;
  averages: StoreAverages;
}) {
  const t = useTranslations("admin.metrics");
  const label = t(metric);
  return (
    <Card className="gap-1 px-4 text-base">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <span
          className="size-2.5 rounded-xs"
          style={{ backgroundColor: COLORS[metric] }}
        />
        {label}
      </p>
      <p className="text-xl font-semibold">
        {formatMetric(metric, total[metric] ?? 0)}
      </p>
      <ChartContainer
        config={{ value: { label, color: COLORS[metric] } }}
        className="mt-2 aspect-auto h-25 w-full text-sm"
      >
        <BarChart
          data={days.map(({ day, averages }) => ({
            day,
            value: averages?.[metric],
          }))}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          barCategoryGap={2}
        >
          <XAxis
            dataKey="day"
            tickFormatter={formatShortDay}
            interval="preserveStartEnd"
            ticks={[days[0].day, days[days.length - 1].day]}
            tickLine={false}
            height={22}
          />
          <ChartTooltip
            isAnimationActive={false}
            content={
              <ChartTooltipContent
                hideIndicator
                className="text-sm"
                labelFormatter={(_, [item]) => formatShortDay(item.payload.day)}
                formatter={(value) => formatMetric(metric, Number(value))}
              />
            }
          />
          <Bar
            dataKey="value"
            fill="var(--color-value)"
            radius={[3, 3, 0, 0]}
            isAnimationActive={false}
          />
        </BarChart>
      </ChartContainer>
    </Card>
  );
}
