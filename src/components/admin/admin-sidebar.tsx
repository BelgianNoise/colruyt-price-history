"use client";

import { LayoutGridIcon, ListIcon, StoreIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/shadcn/sidebar";
import { ADMIN_NAVIGATION, ADMIN_PATH } from "@/lib/admin/navigation";

const ICONS = {
  overview: LayoutGridIcon,
  stores: StoreIcon,
  executions: ListIcon,
};

export function AdminSidebar() {
  const t = useTranslations("admin.navigation");
  const tSite = useTranslations("site");
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar>
      <SidebarHeader className="px-5 pt-5">
        <Link href="/" className="font-bold hover:underline">
          {tSite("alternative-name")}
        </Link>
        <p className="text-sm text-muted-foreground">{t("title")}</p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <nav aria-label={t("title")}>
            <SidebarMenu>
              {ADMIN_NAVIGATION.map(({ key, href }) => {
                const Icon = ICONS[key];
                const isActive =
                  pathname === href ||
                  (href !== ADMIN_PATH && pathname.startsWith(href));
                return (
                  <SidebarMenuItem key={key}>
                    <SidebarMenuButton
                      render={<Link href={href} />}
                      isActive={isActive}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpenMobile(false)}
                      className="h-11 gap-3 px-3 text-base"
                    >
                      <Icon />
                      <span>{t(key)}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </nav>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
