import { getTranslations } from "next-intl/server";
import { KeepFocus } from "@/components/product-filters/keep-focus";
import { ProductSearch } from "@/components/search/product-search";
import { getAisles } from "@/lib/aisles";
import { getStoreOrDefault } from "@/lib/stores";

// The search field is here because the page below is replaced by another one
// whenever a filter changes.
export default async function SearchLayout({
  children,
  params,
}: LayoutProps<"/[store]/zoeken">) {
  const t = await getTranslations("search-page");
  const { id: storeId } = await getStoreOrDefault((await params).store);
  const aisles = await getAisles(storeId);
  return (
    <>
      <section className="bg-brand">
        <div className="wrap pt-5 sm:pt-6">
          <h1 className="mb-5 text-5xl leading-display sm:mb-6 sm:text-7xl lg:text-8xl">
            {t("title")}
          </h1>
          <ProductSearch aisles={aisles} />
        </div>
      </section>
      <KeepFocus>{children}</KeepFocus>
    </>
  );
}
