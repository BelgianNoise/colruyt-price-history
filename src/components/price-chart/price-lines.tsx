"use client";

import { utcTicks } from "d3-time";
import { useFormatter } from "next-intl";
import { useId } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceDot,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/shadcn/chart";
import { formatEuro } from "@/lib/format";
import type { ChartDay } from "@/lib/price-chart";

export function PriceLines({
  days,
  config,
}: {
  days: ChartDay[];
  config: ChartConfig;
}) {
  const format = useFormatter();
  const gradientId = useId();
  const lastDay = days[days.length - 1];
  const dateTicks = utcTicks(
    new Date(days[0].time),
    new Date(lastDay.time),
    // Not more than there are days, or it adds ticks in between them.
    Math.max(1, Math.min(5, days.length - 1)),
  );

  function formatDay(time: number) {
    const date = new Date(time);
    if (date.getUTCDate() !== 1) {
      return format.dateTime(date, { day: "numeric", month: "short" });
    }
    return date.getUTCMonth() === 0
      ? format.dateTime(date, { year: "numeric" })
      : format.dateTime(date, { month: "short" });
  }

  return (
    <ChartContainer
      config={config}
      className="mt-3 aspect-auto h-80 w-full text-base sm:h-112"
    >
      <ComposedChart
        data={days}
        margin={{ top: 10, right: 24, bottom: 0, left: 0 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-own)" stopOpacity={0.34} />
            <stop offset="1" stopColor="var(--color-own)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          type="number"
          scale="time"
          domain={["dataMin", "dataMax"]}
          ticks={dateTicks.map(Number)}
          interval="equidistantPreserveStart"
          minTickGap={24}
          tickFormatter={formatDay}
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <YAxis
          width="auto"
          // Some room below, without it a price that never changed gets an axis below zero.
          domain={[(lowest: number) => Math.max(0, lowest - 0.2), "auto"]}
          niceTicks="snap125"
          interval={0}
          tickFormatter={formatEuro}
          tickLine={false}
          axisLine={false}
          tickMargin={6}
        />
        <ChartTooltip
          isAnimationActive={false}
          itemSorter={({ value }) => -Number(value)}
          content={
            <ChartTooltipContent
              className="gap-1 rounded border-foreground px-3.5 py-2.5 text-base shadow-none"
              labelClassName="font-normal text-muted-foreground"
              labelFormatter={(_, [item]) =>
                format.dateTime(item.payload.time, {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              }
              formatter={(value, name, { color }) => (
                <>
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="flex-1 pr-3.5">
                    {config[String(name)].label}
                  </span>
                  <span className="font-extrabold">
                    {formatEuro(Number(value))}
                  </span>
                </>
              )}
            />
          }
        />
        <Area
          dataKey="own"
          type="stepAfter"
          stroke="var(--color-own)"
          strokeWidth={3}
          strokeLinejoin="round"
          fill={`url(#${gradientId})`}
          fillOpacity={1}
          activeDot={{ r: 5, stroke: "var(--background)", strokeWidth: 2 }}
          isAnimationActive={false}
        />
        {Object.keys(config)
          .filter((key) => key !== "own")
          .map((key) => (
            <Line
              key={key}
              dataKey={key}
              type="stepAfter"
              stroke={`var(--color-${key})`}
              strokeWidth={2}
              strokeDasharray="7 5"
              strokeLinejoin="round"
              dot={false}
              activeDot={{ r: 5, stroke: "var(--background)", strokeWidth: 2 }}
              isAnimationActive={false}
            />
          ))}
        {lastDay.own !== null && (
          <ReferenceDot
            x={lastDay.time}
            y={lastDay.own}
            r={7}
            fill="var(--color-own)"
            stroke="var(--background)"
            strokeWidth={2}
          />
        )}
      </ComposedChart>
    </ChartContainer>
  );
}
