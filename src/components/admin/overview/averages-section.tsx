import { useTranslations } from "next-intl";
import { ColorLabel } from "@/components/admin/color-label";
import { Card } from "@/components/shadcn/card";
import { METRIC_COLORS } from "@/lib/admin/colors";
import { formatMetric } from "@/lib/admin/metrics";
import type { Averages } from "@/lib/admin/overview";

const AVERAGES = [
  { key: "requestsPerDay", metric: "requests" },
  { key: "failedRequestsPerDay", metric: "failedRequests" },
  { key: "bandwidthPerDay", metric: "bandwidth" },
  { key: "duration", metric: "duration" },
  { key: "prices", metric: "prices" },
] as const;

export function AveragesSection({ averages }: { averages: Averages }) {
  const t = useTranslations("admin.overview");
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">{t("averages")}</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(11.5rem,100%),1fr))] gap-3.5">
        {AVERAGES.map(({ key, metric }) => (
          <Card key={key} className="gap-1 px-3.5 text-base">
            <ColorLabel
              label={t(`average.${key}`)}
              color={METRIC_COLORS[metric]}
            />
            <p className="text-2xl font-semibold">
              {formatMetric(metric, averages[key] ?? 0)}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
