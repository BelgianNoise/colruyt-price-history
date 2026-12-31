import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AccountsCard } from "@/components/admin/overview/accounts-card";
import { AveragesSection } from "@/components/admin/overview/averages-section";
import { DatabaseCard } from "@/components/admin/overview/database-card";
import { OverviewPeriodPicker } from "@/components/admin/overview/overview-period-picker";
import { TotalsSection } from "@/components/admin/overview/totals-section";
import { getDatabaseSize } from "@/lib/admin/database";
import { getAccounts, getExecutionTotals } from "@/lib/admin/overview";
import { overviewPeriodSchema } from "@/lib/admin/overview-period";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.navigation");
  return { title: t("overview") };
}

export default async function AdminOverviewPage({
  searchParams,
}: PageProps<"/admin">) {
  const period = overviewPeriodSchema.parse((await searchParams).period);
  const [t, totals, accounts, database] = await Promise.all([
    getTranslations("admin.navigation"),
    getExecutionTotals(period),
    getAccounts(period),
    getDatabaseSize(),
  ]);
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">{t("overview")}</h1>
        <OverviewPeriodPicker selected={period} />
      </div>
      <AveragesSection averages={totals.averages} />
      <TotalsSection period={period} totals={totals} />
      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        <DatabaseCard size={database.size} tables={database.tables} />
        <AccountsCard period={period} accounts={accounts} />
      </div>
    </>
  );
}
