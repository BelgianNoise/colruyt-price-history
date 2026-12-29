import Link from "next/link";
import { useTranslations } from "next-intl";
import { NAVIGATION } from "@/lib/site";

export function SiteNavigation({
  currentPage,
}: {
  currentPage?: string | null;
}) {
  const t = useTranslations("site-header");
  const tNavigation = useTranslations("navigation");
  return (
    <nav aria-label={t("main-menu")} className="hidden gap-x-6 sm:flex">
      {NAVIGATION.map(({ key, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === `/${currentPage}` ? "page" : undefined}
          className="flex min-h-11 items-center text-xl font-bold decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline"
        >
          {tNavigation(key)}
        </Link>
      ))}
    </nav>
  );
}
