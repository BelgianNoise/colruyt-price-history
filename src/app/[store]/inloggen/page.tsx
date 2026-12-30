import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LoginForm } from "@/components/account/login-form";

export const ensureStatic = "navigation";
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("account");
  return { title: t("log-in"), robots: { index: false } };
}

// For direct links, and for coming back from Google.
export default function LoginPage() {
  return (
    <section className="flex min-h-150 justify-center bg-brand-soft px-4 py-10 sm:py-18">
      <LoginForm />
    </section>
  );
}
