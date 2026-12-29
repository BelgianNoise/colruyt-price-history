import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeading({
  title,
  subtitle,
  linkLabel,
  href,
}: {
  title: string;
  subtitle?: ReactNode;
  linkLabel?: string;
  href?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
      <div>
        <h2 className="text-4xl sm:text-5xl">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-muted-foreground sm:text-xl">{subtitle}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="flex min-h-11 items-center gap-1 text-xl font-extrabold text-brand-text hover:underline"
        >
          {linkLabel}
          <ChevronRightIcon className="size-5" />
        </Link>
      )}
    </div>
  );
}
