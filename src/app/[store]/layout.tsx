import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StorePickerProvider } from "@/components/store-picker/store-picker";
import { getEnabledStores, getStoreOrDefault } from "@/lib/stores";

// Fully static pages, so there is no loading state to show while the store is read.
export const ensureStatic = "navigation";
export const instant = false;

export async function generateStaticParams() {
  const stores = await getEnabledStores();
  return stores.map(({ id }) => ({ store: id }));
}

export default async function StoreLayout({
  children,
  params,
}: LayoutProps<"/[store]">) {
  const storeId = (await params).store;
  const store = await getStoreOrDefault(storeId);
  return (
    <StorePickerProvider storeId={store.id}>
      <SiteHeader storeName={store.name} />
      <main>{children}</main>
      <SiteFooter store={store} />
    </StorePickerProvider>
  );
}
