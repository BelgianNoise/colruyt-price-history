"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { ToggleGroup, ToggleGroupItem } from "@/components/shadcn/toggle-group";
import { ADMIN_PATH } from "@/lib/admin/navigation";
import {
  OVERVIEW_PERIODS,
  type OverviewPeriod,
} from "@/lib/admin/overview-period";

export function OverviewPeriodPicker({
  selected,
}: {
  selected: OverviewPeriod;
}) {
  const t = useTranslations("admin.overview");
  const router = useRouter();
  return (
    <ToggleGroup
      variant="outline"
      spacing={0}
      aria-label={t("period")}
      value={[selected]}
      onValueChange={([period]) =>
        period && router.push(`${ADMIN_PATH}?period=${period}`)
      }
    >
      {OVERVIEW_PERIODS.map((period) => (
        <ToggleGroupItem
          key={period}
          value={period}
          className="h-11 px-3.5! text-base aria-pressed:bg-foreground aria-pressed:text-background"
        >
          {t(`periods.${period}`)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
