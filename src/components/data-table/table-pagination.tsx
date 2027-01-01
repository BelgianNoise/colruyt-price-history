import { useTranslations } from "next-intl";
import { Button } from "@/components/shadcn/button";

export function TablePagination({
  page, // the first one is 0
  pageSize,
  total,
  onPageChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}) {
  const t = useTranslations("data-table");
  const last = Math.min((page + 1) * pageSize, total);
  return (
    <div className="mt-4 flex min-h-11 items-center justify-between gap-4">
      <p role="status" className="text-muted-foreground">
        {total === 0
          ? t("nothing-found")
          : t("range", { first: page * pageSize + 1, last, total })}
      </p>
      {total > pageSize && (
        <div className="flex gap-2">
          <Button
            variant="outline"
            disabled={page === 0}
            onClick={() => onPageChange(page - 1)}
            className="h-11 px-4 text-base"
          >
            {t("previous")}
          </Button>
          <Button
            variant="outline"
            disabled={last === total}
            onClick={() => onPageChange(page + 1)}
            className="h-11 px-4 text-base"
          >
            {t("next")}
          </Button>
        </div>
      )}
    </div>
  );
}
