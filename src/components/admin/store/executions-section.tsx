import Link from "next/link";
import { useTranslations } from "next-intl";
import { ExecutionsTable } from "@/components/admin/executions/executions-table";
import { executionsHref } from "@/lib/admin/execution-filters";
import type { Execution } from "@/lib/admin/executions";

export function ExecutionsSection({
  storeId,
  executions,
}: {
  storeId: string;
  executions: Execution[];
}) {
  const t = useTranslations("admin.store");
  return (
    <section className="mt-8">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold">{t("executions")}</h2>
        <Link
          href={executionsHref({ store: storeId })}
          className="font-medium underline underline-offset-3"
        >
          {t("all-executions")}
        </Link>
      </div>
      <ExecutionsTable executions={executions} showStore={false} />
    </section>
  );
}
