"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { PeriodPicker } from "@/components/price-chart/period-picker";
import { PriceChartLegend } from "@/components/price-chart/price-chart-legend";
import { PriceLines } from "@/components/price-chart/price-lines";
import { PriceSummary } from "@/components/price-chart/price-summary";
import { getChartDays, type Period, type PricePoint } from "@/lib/price-chart";

export function PriceChart({
  title,
  storeName,
  points,
}: {
  title: string;
  storeName: string;
  points: PricePoint[]; // at least one
}) {
  const t = useTranslations("price-chart");
  const [period, setPeriod] = useState<Period>("year");
  const days = getChartDays(points, period);
  const hasOtherStores = days.some(({ lowest }) => lowest !== null);

  const config = {
    own: { label: storeName, color: "var(--chart-own)" },
    ...(hasOtherStores && {
      lowest: { label: t("lowest"), color: "var(--chart-lowest)" },
      highest: { label: t("highest"), color: "var(--chart-highest)" },
    }),
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6">
        <div className="pb-5">
          <h2 className="text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-2 text-muted-foreground sm:text-xl">
            <PriceSummary days={days} storeName={storeName} />
          </p>
        </div>
        <PeriodPicker selected={period} onSelect={setPeriod} />
      </div>
      <div className="rounded bg-background px-3 py-5 sm:px-8 sm:py-7">
        <PriceChartLegend
          items={Object.entries(config).map(([key, { label, color }]) => ({
            label,
            color,
            isDashed: key !== "own",
          }))}
        />
        <PriceLines days={days} config={config} />
      </div>
    </>
  );
}
