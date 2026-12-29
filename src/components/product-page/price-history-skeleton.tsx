import { SectionSkeleton } from "@/components/product-page/section-skeleton";

export function PriceHistorySkeleton() {
  return (
    <div className="bg-brand-soft">
      <div className="wrap py-12 sm:py-16">
        <SectionSkeleton />
      </div>
    </div>
  );
}
