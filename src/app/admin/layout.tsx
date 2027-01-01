import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminTheme } from "@/components/admin/admin-theme";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/shadcn/sidebar";
import { requireAdmin } from "@/lib/admin/login";
import { cn } from "@/lib/utils";

// There is nothing to show before we know that it is an admin.
export const instant = false;

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.navigation");
  return { title: t("title"), robots: { index: false } };
}

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();
  return (
    <NextIntlClientProvider messages={await getMessages()}>
      <AdminTheme fontClassName={inter.className} />
      <SidebarProvider
        className={cn("dark text-base text-foreground", inter.className)}
      >
        <AdminSidebar />
        <SidebarInset className="min-w-0 px-4 py-6 sm:px-10 sm:py-8">
          <SidebarTrigger className="-ml-3.5 mb-2 size-11 md:hidden" />
          {children}
        </SidebarInset>
      </SidebarProvider>
    </NextIntlClientProvider>
  );
}
