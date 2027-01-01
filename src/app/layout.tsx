import type { Metadata, Viewport } from "next";
import { Alegreya_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { AccountProvider } from "@/components/account/account-provider";
import { UserDataProvider } from "@/components/account/user-data-provider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const alegreyaSans = Alegreya_Sans({
  variable: "--font-alegreya-sans",
  weight: ["400", "700", "800", "900"],
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("metadata");
  const tSite = await getTranslations("site");
  const name = tSite("alternative-name");
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title", { name }),
      template: t("title-template", { name }),
    },
    description: t("description"),
    openGraph: {
      type: "website",
      locale: locale.replace("-", "_"),
      siteName: name,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const prefetch = "partial";

export const viewport: Viewport = { themeColor: "#f5822a" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The texts of the admin pages are not sent to visitors.
  const messages = { ...(await getMessages()), admin: undefined };
  return (
    <html lang={await getLocale()} className={alegreyaSans.variable}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <AccountProvider>
            <UserDataProvider>{children}</UserDataProvider>
          </AccountProvider>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
