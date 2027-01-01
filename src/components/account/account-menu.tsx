"use client";

import { useClerk } from "@clerk/nextjs";
import { UserIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { UserRole, useUserRole } from "@/components/account/use-user-role";
import { Button } from "@/components/shadcn/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/shadcn/dropdown-menu";
import { ADMIN_PATH } from "@/lib/admin/navigation";
import { ACCOUNT_PATH } from "@/lib/site";

const ITEM = "min-h-11 px-3 text-xl font-bold";

export function AccountMenu() {
  const t = useTranslations("account");
  const { signOut } = useClerk();
  const role = useUserRole();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="link" />}
        className="-mx-2 h-auto min-h-11 min-w-11 px-0 text-xl font-bold sm:mx-0"
      >
        <UserIcon className="size-6.5 sm:size-5" />
        <span className="max-sm:sr-only">{t("menu")}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 p-2">
        <DropdownMenuItem
          className={ITEM}
          render={<Link href={ACCOUNT_PATH} />}
        >
          {t("title")}
        </DropdownMenuItem>
        {role === UserRole.ADMIN && (
          <DropdownMenuItem
            className={ITEM}
            render={<Link href={ADMIN_PATH} />}
          >
            {t("admin")}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className={ITEM} onClick={() => signOut()}>
          {t("log-out")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
