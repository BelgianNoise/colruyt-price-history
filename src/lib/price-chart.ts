export type PricePoint = {
  day: string;
  own: number | null; // null: not sold
  lowest: number | null; // of all stores, null: no other store
  highest: number | null;
};

export type ChartDay = Omit<PricePoint, "day"> & { time: number };

export const PERIODS = ["month", "half-year", "year", "all"] as const;
export type Period = (typeof PERIODS)[number];

const DAY = 24 * 60 * 60 * 1000;

function monthsBefore(time: number, months: number): number {
  const date = new Date(time);
  return date.setUTCMonth(date.getUTCMonth() - months);
}

function getPeriodStart(period: Period, last: number): number {
  switch (period) {
    case "month":
      return monthsBefore(last, 1);
    case "half-year":
      return monthsBefore(last, 6);
    case "year":
      return monthsBefore(last, 12);
    case "all":
      return 0;
  }
}

// One entry per day, so the tooltip works on every day. Never starts before the first price.
export function getChartDays(points: PricePoint[], period: Period): ChartDay[] {
  const last = Date.parse(points[points.length - 1].day);
  const first = Date.parse(points[0].day);
  const start = Math.max(first, getPeriodStart(period, last));
  const days: ChartDay[] = [];
  let index = 0;
  for (let time = start; time <= last; time += DAY) {
    while (
      index + 1 < points.length &&
      Date.parse(points[index + 1].day) <= time
    ) {
      index++;
    }
    const { own, lowest, highest } = points[index];
    days.push({ time, own, lowest, highest });
  }
  return days;
}
