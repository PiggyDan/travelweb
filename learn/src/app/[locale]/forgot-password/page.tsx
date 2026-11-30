import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/password-reset";
import { getDictionary } from "@/lib/dictionary";
import { href } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

export const metadata: Metadata = { title: "Reset password", robots: { index: false } };

export default async function Page({ params }: PageProps<"/[locale]/forgot-password">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return (
    <div className="container-page py-14 md:py-20">
      <div className="mx-auto w-full max-w-md">
        <h1 className="display text-4xl text-ink">{d.auth.forgotTitle}</h1>
        <p className="mt-3 text-ink-2">{d.auth.forgotLead}</p>
        <div className="mt-8">
          <ForgotPasswordForm />
        </div>
        <p className="mt-6 text-sm">
          <Link href={href(locale, "/login")} className="font-semibold text-accent hover:underline">
            {d.auth.backToSignIn}
          </Link>
        </p>
      </div>
    </div>
  );
}
