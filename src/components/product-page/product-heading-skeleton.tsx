import { Skeleton } from "@/components/shadcn/skeleton";

export function ProductHeadingSkeleton() {
  return (
    <div className="bg-brand">
      <div className="wrap grid gap-10 pt-12 pb-11 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14">
        <Skeleton className="hidden h-110 bg-card/30 md:block" />
        <div>
          <Skeleton className="h-24 bg-card/30 sm:h-32" />
          <Skeleton className="mt-8 h-140 bg-card/60 md:h-72" />
        </div>
      </div>
    </div>
  );
}
