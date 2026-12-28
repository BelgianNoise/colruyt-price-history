import Link from "next/link";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button, buttonVariants } from "@/components/shadcn/button";
import { cn } from "@/lib/utils";

const PILL =
  "h-14 gap-2.5 rounded-full px-6 text-xl font-extrabold [&_svg:not([class*='size-'])]:size-5.5";

export function PillButton({
  className,
  ...props
}: ComponentProps<typeof Button>) {
  return <Button {...props} className={cn(PILL, className)} />;
}

export function PillLink({
  className,
  variant,
  ...props
}: ComponentProps<typeof Link> &
  Pick<VariantProps<typeof buttonVariants>, "variant">) {
  return (
    <Link
      {...props}
      className={cn(buttonVariants({ variant }), PILL, className)}
    />
  );
}
