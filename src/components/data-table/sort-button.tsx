import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "@/components/shadcn/button";

const ICONS = { asc: ArrowUpIcon, desc: ArrowDownIcon };

export function SortButton({
  sorted,
  children,
  ...props
}: ComponentProps<typeof Button> & { sorted: "asc" | "desc" | false }) {
  const Icon = sorted ? ICONS[sorted] : ChevronsUpDownIcon;
  return (
    <Button variant="ghost" className="-mx-2.5" {...props}>
      {children}
      <Icon className={sorted ? undefined : "opacity-40"} />
    </Button>
  );
}
