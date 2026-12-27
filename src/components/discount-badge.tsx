import { cn } from "@/lib/utils";

export function DiscountBadge({
  percent,
  className,
}: {
  percent: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block -skew-x-20 bg-deal px-3 pt-0.5 pb-1 text-base leading-tight font-black whitespace-nowrap text-white",
        className,
      )}
    >
      <span className="inline-block skew-x-20">−{Math.round(percent)}%</span>
    </span>
  );
}
