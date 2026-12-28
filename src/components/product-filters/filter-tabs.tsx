import Link from "next/link";
import { useFormatter } from "next-intl";

type Tab = { label: string; count: number; href: string; isCurrent: boolean };

export function FilterTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const format = useFormatter();
  return (
    <nav aria-label={label} className="flex gap-1.5 pl-1">
      {tabs.map(({ label, count, href, isCurrent }) => (
        <Link
          key={label}
          href={href}
          scroll={false}
          prefetch={false}
          aria-current={isCurrent ? "page" : undefined}
          data-keep-focus={label}
          className="flex h-12 -skew-x-9 items-center bg-foreground/10 px-5 text-xl font-black tracking-tight hover:bg-foreground/20 aria-[current=page]:bg-background sm:h-13 sm:px-7 sm:text-2xl"
        >
          <span className="skew-x-9">
            {label}
            <span className="text-lg font-normal tracking-normal sm:text-xl">
              {" - "}{format.number(count)}
            </span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
