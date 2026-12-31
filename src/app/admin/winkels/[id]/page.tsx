import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { SchedulesCard } from "@/components/admin/store/schedules-card";
import { StoreForm } from "@/components/admin/store/store-form";
import { StoreHeader } from "@/components/admin/store/store-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import { getStoreSchedules } from "@/lib/admin/schedules";
import { getStoreDetails } from "@/lib/admin/stores";

type Props = PageProps<"/admin/winkels/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const store = await getStoreDetails((await params).id);
  return { title: store?.displayName ?? store?.name };
}

export default async function AdminStorePage({ params }: Props) {
  const { id } = await params;
  const [t, store, schedules] = await Promise.all([
    getTranslations("admin.store"),
    getStoreDetails(id),
    getStoreSchedules(id),
  ]);
  if (!store) notFound();
  return (
    <>
      <StoreHeader store={store} />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <SchedulesCard storeId={store.id} schedules={schedules} />
        <Card className="text-base">
          <CardHeader>
            <CardTitle>
              <h2 className="text-lg font-semibold">{t("title")}</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <StoreForm store={store} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
