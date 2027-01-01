"use client";

import { Bar, BarChart, BarStack, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/shadcn/chart";
import { cn } from "@/lib/utils";

const TICK = { fill: "var(--muted-foreground)" };

// One bar per date, with the values of the config on top of each other.
export function TimeBars({
  steps,
  config,
  formatDate,
  formatValue,
  isSmall = false,
}: {
  steps: { date: string; [key: string]: string | number | null }[];
  config: ChartConfig;
  formatDate: (date: string) => string;
  formatValue: (value: number) => string;
  isSmall?: boolean; // without the values on the left, and only with the first and last date
}) {
  const keys = Object.keys(config);
  return (
    <ChartContainer
      config={config}
      className={cn("aspect-auto w-full text-sm", isSmall ? "h-25" : "h-65")}
    >
      <BarChart
        data={steps}
        margin={{ top: isSmall ? 0 : 8, right: 0, bottom: 0, left: 0 }}
        barCategoryGap={isSmall ? 2 : "14%"}
        maxBarSize={64}
      >
        {!isSmall && <CartesianGrid vertical={false} />}
        {!isSmall && (
          <YAxis
            width="auto"
            tickCount={3}
            allowDecimals={false}
            tickFormatter={formatValue}
            tick={TICK}
            tickLine={false}
            axisLine={false}
          />
        )}
        <XAxis
          dataKey="date"
          tickFormatter={formatDate}
          tick={TICK}
          interval={isSmall ? "preserveStartEnd" : "equidistantPreserveStart"}
          ticks={isSmall ? [steps[0].date, steps.at(-1)!.date] : undefined}
          minTickGap={24}
          tickLine={false}
          height={22}
        />
        <ChartTooltip
          isAnimationActive={false}
          content={
            <ChartTooltipContent
              className="text-sm"
              labelFormatter={(_, [item]) => formatDate(item.payload.date)}
              formatter={(value, name) => (
                <>
                  {keys.length > 1 && (
                    <span className="flex-1 text-muted-foreground">
                      {config[String(name)].label}
                    </span>
                  )}
                  {formatValue(Number(value))}
                </>
              )}
            />
          }
        />
        <BarStack radius={[3, 3, 0, 0]}>
          {keys.map((key) => (
            <Bar
              key={key}
              dataKey={key}
              fill={`var(--color-${key})`}
              minPointSize={(_, index) => (steps[index][key] ? 3 : 0)}
              isAnimationActive={false}
            />
          ))}
        </BarStack>
      </BarChart>
    </ChartContainer>
  );
}
