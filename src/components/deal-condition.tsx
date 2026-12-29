import { useTranslations } from "next-intl";
import {
  formatDealCondition,
  type DealConditionOptions,
} from "@/lib/deal-condition";

export function DealCondition(options: DealConditionOptions) {
  return formatDealCondition(useTranslations("deal"), options);
}
