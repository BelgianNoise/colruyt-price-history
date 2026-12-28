"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useLinkStatus } from "next/link";
import type { ReactNode } from "react";
import { PillLink } from "@/components/pill-button";

export function MoreLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <PillLink href={href} replace scroll={false} prefetch={false}>
      {children}
      <Spinner />
    </PillLink>
  );
}

function Spinner() {
  const { pending } = useLinkStatus();
  return pending && <LoaderCircleIcon className="animate-spin" />;
}
