"use client";

import { useTranslations } from "next-intl";
import { TimeBars } from "@/components/admin/time-bars";
import { TitledCard } from "@/components/titled-card";
import { ACCOUNTS_COLOR } from "@/lib/admin/colors";
import type { Accounts } from "@/lib/admin/overview";
import type { OverviewPeriod } from "@/lib/admin/overview-period";
import { formatMonth, formatShortDay } from "@/lib/date-format";
import { formatNumber } from "@/lib/format";

export function AccountsCard({
  period,
  accounts: { total, added, steps },
}: {
  period: OverviewPeriod;
  accounts: Accounts;
}) {
  const t = useTranslations("admin.overview");
  return (
    <TitledCard title={t("accounts")}>
      <p className="mb-4 flex items-baseline gap-2.5">
        <span className="text-2xl font-semibold">{formatNumber(total)}</span>
        {period === "30-days" && (
          <span className="text-muted-foreground">{t("added", { added })}</span>
        )}
      </p>
      <TimeBars
        steps={steps}
        config={{ accounts: { label: t("accounts"), color: ACCOUNTS_COLOR } }}
        formatDate={period === "all" ? formatMonth : formatShortDay}
        formatValue={formatNumber}
      />
    </TitledCard>
  );
}
