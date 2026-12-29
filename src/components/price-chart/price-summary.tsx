import { useTranslations } from "next-intl";
import { formatEuro } from "@/lib/format";
import type { ChartDay } from "@/lib/price-chart";

export function PriceSummary({
  days,
  storeName,
}: {
  days: ChartDay[];
  storeName: string;
}) {
  const t = useTranslations("price-chart.summary");
  const prices = days.map(({ own }) => own).filter((price) => price !== null);
  if (prices.length === 0) return t("not-sold", { store: storeName });

  const lowest = formatEuro(Math.min(...prices));
  const highest = formatEuro(Math.max(...prices));
  return lowest === highest
    ? t("one-price", { store: storeName, price: lowest })
    : t("range", { store: storeName, lowest, highest });
}
