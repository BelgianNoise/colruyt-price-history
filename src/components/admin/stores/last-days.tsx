import { useFormatter, useTranslations } from "next-intl";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/shadcn/tooltip";
import type { DayStatus, ExecutionStatus } from "@/lib/admin/executions";
import { cn } from "@/lib/utils";

const COLORS: Record<ExecutionStatus | "none", string> = {
  none: "border",
  queued: "bg-muted-foreground/40",
  running: "bg-blue-400",
  success: "bg-saving",
  failed: "bg-destructive",
};

export function LastDays({ days }: { days: DayStatus[] }) {
  const t = useTranslations("admin");
  const format = useFormatter();
  if (days.length === 0) return null;
  const failedDays = days.filter(({ hasFailed }) => hasFailed).length;
  return (
    <Tooltip>
      {({ payload }) => (
        <>
          <div
            role="img"
            aria-label={t("stores.failed-days", { count: failedDays })}
            className="relative flex w-fit"
          >
            {days.map(({ day, lastStatus, hasFailed }) => {
              const status = hasFailed ? "failed" : (lastStatus ?? "none");
              const date = format.dateTime(new Date(day), {
                day: "numeric",
                month: "short",
              });
              return (
                <TooltipTrigger
                  key={day}
                  render={<span />}
                  delay={0}
                  payload={`${date}: ${t(`status.${status}`)}`}
                  className="px-[1.5px]"
                >
                  <span
                    className={cn(
                      "block h-6.5 w-3.5 rounded-xs",
                      COLORS[status],
                    )}
                  />
                </TooltipTrigger>
              );
            })}
          </div>
          <TooltipContent className="text-sm">
            {payload as string}
          </TooltipContent>
        </>
      )}
    </Tooltip>
  );
}
