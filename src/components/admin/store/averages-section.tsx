import { useTranslations } from "next-intl";
import { MetricChart } from "@/components/admin/store/metric-chart";
import { AVERAGE_DAYS, type StoreAverages } from "@/lib/admin/averages";
import { METRICS } from "@/lib/admin/metrics";

export function AveragesSection({ averages }: { averages: StoreAverages }) {
  const t = useTranslations("admin.store");
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-lg font-semibold">
        {t("averages", { days: AVERAGE_DAYS })}
      </h2>
      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {METRICS.map((metric) => (
          <MetricChart key={metric} metric={metric} averages={averages} />
        ))}
      </div>
    </section>
  );
}
