import { Skeleton } from "@/components/shadcn/skeleton";

export function SectionSkeleton() {
  return (
    <div>
      <Skeleton className="h-10 w-60 bg-foreground/10 sm:h-12" />
      <Skeleton className="mt-6 h-90 bg-foreground/10" />
    </div>
  );
}
