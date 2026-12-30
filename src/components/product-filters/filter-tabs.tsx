import Link from "next/link";
import { useFormatter } from "next-intl";

type Tab = { label: string; count: number; href: string; isCurrent: boolean };

export function FilterTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const format = useFormatter();
  return (
    <nav aria-label={label} className="flex gap-1 pl-1 sm:gap-1.5">
      {tabs.map(({ label, count, href, isCurrent }) => (
        <Link
          key={label}
          href={href}
          scroll={false}
          prefetch={false}
          aria-current={isCurrent ? "page" : undefined}
          data-keep-focus={label}
          className="flex h-12 -skew-x-9 items-center bg-foreground/10 px-3 text-lg font-black tracking-tight whitespace-nowrap hover:bg-foreground/20 aria-[current=page]:bg-background sm:h-13 sm:px-7 sm:text-2xl"
        >
          <span className="skew-x-9">
            {label}
            <span className="text-base font-normal tracking-normal max-[24rem]:hidden sm:text-xl">
              {" - "}{format.number(count)}
            </span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
