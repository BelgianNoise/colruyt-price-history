import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { StoresTable } from "@/components/admin/stores/stores-table";
import { getAdminStores } from "@/lib/admin/stores";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.navigation");
  return { title: t("stores") };
}

export default async function AdminStoresPage() {
  const t = await getTranslations("admin.navigation");
  return (
    <>
      <h1 className="mb-5 text-3xl font-semibold">{t("stores")}</h1>
      <StoresTable stores={await getAdminStores()} />
    </>
  );
}
