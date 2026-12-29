import { useTranslations } from "next-intl";
import { ToggleGroup, ToggleGroupItem } from "@/components/shadcn/toggle-group";
import { PERIODS, type Period } from "@/lib/price-chart";

export function PeriodPicker({
  selected,
  onSelect,
}: {
  selected: Period;
  onSelect: (period: Period) => void;
}) {
  const t = useTranslations("price-chart");
  return (
    <ToggleGroup
      aria-label={t("period")}
      value={[selected]}
      onValueChange={([value]) => {
        const period = PERIODS.find((option) => option === value);
        if (period) onSelect(period);
      }}
      className="gap-1 rounded-none px-1 sm:gap-1.5"
    >
      {PERIODS.map((period) => (
        <ToggleGroupItem
          key={period}
          value={period}
          className="h-11.5 -skew-x-9 rounded-none bg-brand/30 px-2.5 text-base font-black tracking-tight hover:bg-brand/50 aria-pressed:bg-background sm:h-12.5 sm:px-5 sm:text-xl"
        >
          <span className="skew-x-9 sm:hidden">
            {t(`short-periods.${period}`)}
          </span>
          <span className="hidden skew-x-9 sm:block">
            {t(`periods.${period}`)}
          </span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
