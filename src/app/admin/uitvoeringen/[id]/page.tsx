import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ExecutionDetails } from "@/components/admin/executions/execution-details";
import { ExecutionHeader } from "@/components/admin/executions/execution-header";
import { MetricsTable } from "@/components/admin/executions/metrics-table";
import { RefreshWhile } from "@/components/refresh-while";
import { TitledCard } from "@/components/titled-card";
import { getAveragesBefore } from "@/lib/admin/averages";
import { getExecution, isBusy, type Execution } from "@/lib/admin/executions";
import { getStoreDetails } from "@/lib/admin/stores";
import { formatDateTime } from "@/lib/date-format";

type Props = PageProps<"/admin/uitvoeringen/[id]">;

function getTitle({ storeName, startedAt, queuedAt }: Execution): string {
  return `${storeName}, ${formatDateTime(startedAt ?? queuedAt)}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const execution = await getExecution((await params).id);
  if (!execution) return {};
  return { title: getTitle(execution) };
}

export default async function AdminExecutionPage({ params }: Props) {
  const execution = await getExecution((await params).id);
  if (!execution) notFound();
  const [t, store, averages] = await Promise.all([
    getTranslations("admin.execution"),
    getStoreDetails(execution.storeId),
    getAveragesBefore(execution),
  ]);
  return (
    <>
      <RefreshWhile condition={isBusy(execution)} />
      <ExecutionHeader
        title={getTitle(execution)}
        execution={execution}
        store={store}
      />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {execution.error && (
          <div className="lg:col-span-2">
            <TitledCard title={t("error")}>
              <pre className="rounded-md bg-background p-4 text-sm wrap-anywhere whitespace-pre-wrap">
                {execution.error}
              </pre>
            </TitledCard>
          </div>
        )}
        <TitledCard title={t("title")}>
          <ExecutionDetails execution={execution} />
        </TitledCard>
        <TitledCard title={t("metrics")}>
          <MetricsTable metrics={execution} averages={averages} />
        </TitledCard>
      </div>
    </>
  );
}
