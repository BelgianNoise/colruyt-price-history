import type { useTranslations } from "next-intl";

export type DealConditionOptions = {
  minQuantity: number | null;
  isWeightArticle: boolean;
  withUnit?: boolean; // "vanaf 2 stuks" instead of "vanaf 2"
};

export function formatDealCondition(
  t: ReturnType<typeof useTranslations<"deal">>,
  { minQuantity, isWeightArticle, withUnit = false }: DealConditionOptions,
): string {
  if (isWeightArticle) {
    return minQuantity === null
      ? t("per-kilo")
      : t("from-kilos", { quantity: minQuantity });
  }
  if (minQuantity === null || minQuantity <= 1) return t("per-piece");
  return t(withUnit ? "from-pieces-with-unit" : "from-pieces", {
    quantity: minQuantity,
  });
}
