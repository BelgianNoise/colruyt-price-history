import { cn } from "@/lib/utils";

export type LegendItem = { label: string; color: string; isDashed: boolean };

export function PriceChartLegend({ items }: { items: LegendItem[] }) {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-1.5">
      {items.map(({ label, color, isDashed }) => (
        <li key={label} className="flex items-center gap-2.5">
          <span
            className={cn("w-6.5 border-t-3", isDashed && "border-dashed")}
            style={{ borderColor: color }}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}
