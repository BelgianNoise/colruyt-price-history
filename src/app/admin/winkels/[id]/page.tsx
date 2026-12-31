import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { AveragesSection } from "@/components/admin/store/averages-section";
import { ExecutionsSection } from "@/components/admin/store/executions-section";
import { SchedulesCard } from "@/components/admin/store/schedules-card";
import { StoreForm } from "@/components/admin/store/store-form";
import { StoreHeader } from "@/components/admin/store/store-header";
import { RefreshWhile } from "@/components/refresh-while";
import { TitledCard } from "@/components/titled-card";
import { getStoreAverages } from "@/lib/admin/averages";
import { getExecutions } from "@/lib/admin/executions";
import { getStoreSchedules } from "@/lib/admin/schedules";
import { getStoreDetails } from "@/lib/admin/stores";

const EXECUTIONS_SHOWN = 5;

type Props = PageProps<"/admin/winkels/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const store = await getStoreDetails((await params).id);
  return { title: store?.displayName ?? store?.name };
}

export default async function AdminStorePage({ params }: Props) {
  const { id } = await params;
  const [t, store, schedules, averages, executions] = await Promise.all([
    getTranslations("admin.store"),
    getStoreDetails(id),
    getStoreSchedules(id),
    getStoreAverages(id),
    getExecutions({ store: id, page: 1 }, EXECUTIONS_SHOWN),
  ]);
  if (!store) notFound();
  return (
    <>
      <RefreshWhile condition={store.isBusy} />
      <StoreHeader store={store} />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <SchedulesCard storeId={store.id} schedules={schedules} />
        <TitledCard title={t("title")}>
          <StoreForm store={store} />
        </TitledCard>
      </div>
      {averages && <AveragesSection averages={averages} />}
      {executions.length > 0 && (
        <ExecutionsSection storeId={id} executions={executions} />
      )}
    </>
  );
}
