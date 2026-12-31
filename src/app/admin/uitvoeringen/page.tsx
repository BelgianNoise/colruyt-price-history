import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ExecutionFilterBar } from "@/components/admin/executions/execution-filter-bar";
import { ExecutionPagination } from "@/components/admin/executions/execution-pagination";
import { ExecutionsTable } from "@/components/admin/executions/executions-table";
import { RefreshWhile } from "@/components/refresh-while";
import {
  executionFiltersSchema,
  executionsHref,
} from "@/lib/admin/execution-filters";
import { countExecutions, getExecutions, isBusy } from "@/lib/admin/executions";
import { getStoresWithExecutions } from "@/lib/admin/stores";

const EXECUTIONS_PER_PAGE = 25;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.navigation");
  return { title: t("executions") };
}

export default async function AdminExecutionsPage({
  searchParams,
}: PageProps<"/admin/uitvoeringen">) {
  const filters = executionFiltersSchema.parse(await searchParams);
  const [t, stores, executions, total] = await Promise.all([
    getTranslations("admin.navigation"),
    getStoresWithExecutions(),
    getExecutions(filters, EXECUTIONS_PER_PAGE),
    countExecutions(filters),
  ]);
  if (executions.length === 0 && filters.page > 1) {
    redirect(executionsHref({ ...filters, page: 1 }));
  }
  return (
    <>
      <RefreshWhile condition={executions.some(isBusy)} />
      <h1 className="mb-5 text-3xl font-semibold">{t("executions")}</h1>
      <ExecutionFilterBar filters={filters} stores={stores} />
      <ExecutionsTable executions={executions} />
      <ExecutionPagination
        filters={filters}
        pageSize={EXECUTIONS_PER_PAGE}
        total={total}
      />
    </>
  );
}
