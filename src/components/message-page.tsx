import type { ReactNode } from "react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/shadcn/empty";

export function MessagePage({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-dvh bg-brand">
      <Empty className="gap-7">
        <EmptyHeader className="max-w-4xl gap-5">
          <EmptyTitle>
            <h1 className="text-6xl leading-display lg:text-7xl xl:text-8xl">
              {title}
            </h1>
          </EmptyTitle>
          <EmptyDescription className="max-w-xl text-xl text-foreground sm:text-2xl">
            {text}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>{children}</EmptyContent>
      </Empty>
    </main>
  );
}
