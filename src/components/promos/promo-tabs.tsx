"use client";

import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";
import { usePromoFilters } from "@/components/promos/use-promo-filters";
import { promosHref, PROMOS_PER_PAGE } from "@/lib/promo-filters";

export function PromoTabs({
  count,
  newCount,
}: {
  count: number;
  newCount: number;
}) {
  const t = useTranslations("promos-page.tabs");
  const format = useFormatter();
  const filters = usePromoFilters();
  const tabs = [
    { label: t("all"), count, onlyNew: false },
    { label: t("new"), count: newCount, onlyNew: true },
  ];
  return (
    <nav aria-label={t("label")} className="flex gap-1.5 pl-1">
      {tabs.map(({ label, count, onlyNew }) => (
        <Link
          key={label}
          href={promosHref({ ...filters, onlyNew, limit: PROMOS_PER_PAGE })}
          scroll={false}
          prefetch={false}
          aria-current={onlyNew === filters.onlyNew ? "page" : undefined}
          className="flex h-12 -skew-x-9 items-center bg-foreground/10 px-5 text-xl font-black tracking-tight hover:bg-foreground/20 aria-[current=page]:bg-background sm:h-13 sm:px-7 sm:text-2xl"
        >
          <span className="skew-x-9">
            {label}
            <span className="text-lg font-normal tracking-normal sm:text-xl">
              {" - "}{format.number(count)}
            </span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
