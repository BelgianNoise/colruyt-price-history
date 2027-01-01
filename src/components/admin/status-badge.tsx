import { useTranslations } from "next-intl";
import { Badge } from "@/components/shadcn/badge";
import type { ExecutionStatus } from "@/lib/admin/executions";
import { cn } from "@/lib/utils";

const COLORS: Record<ExecutionStatus, string> = {
  queued: "bg-muted text-muted-foreground",
  running: "bg-blue-400/15 text-blue-400",
  success: "bg-saving/15 text-saving",
  failed: "bg-destructive/15 text-destructive",
};

export function StatusBadge({ status }: { status: ExecutionStatus }) {
  const t = useTranslations("admin.status");
  return (
    <Badge
      className={cn("h-7 gap-1.5 rounded-md px-2.5 text-sm", COLORS[status])}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {t(status)}
    </Badge>
  );
}
