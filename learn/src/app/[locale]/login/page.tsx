import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "@/components/auth-page";
import { getMe, safeNext } from "@/lib/backend";
import { href } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function Page({ params, searchParams }: PageProps<"/[locale]/login">) {
  const locale = await resolveLocale(params);
  const next = safeNext((await searchParams).next);
  if (await getMe()) redirect(next ?? href(locale, "/dashboard"));
  return <AuthPage locale={locale} mode="login" next={next} />;
}
