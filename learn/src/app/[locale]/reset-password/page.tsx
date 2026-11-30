import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "@/components/password-reset";
import { getDictionary } from "@/lib/dictionary";
import { href } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

// The token is in the URL: keep the page out of search engines and don't leak it to other sites.
export const metadata: Metadata = { title: "Set a new password", robots: { index: false }, referrer: "no-referrer" };

export default async function Page({ params, searchParams }: PageProps<"/[locale]/reset-password">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const raw = (await searchParams).token;
  const token = typeof raw === "string" && /^[A-Za-z0-9_-]{20,100}$/.test(raw) ? raw : null;
  return (
    <div className="container-page py-14 md:py-20">
      <div className="mx-auto w-full max-w-md">
        <h1 className="display text-4xl text-ink">{d.auth.resetTitle}</h1>
        <p className="mt-3 text-ink-2">{token ? d.auth.resetLead : d.auth.resetMissing}</p>
        <div className="mt-8">
          {token ? (
            <ResetPasswordForm token={token} />
          ) : (
            <Link href={href(locale, "/forgot-password")} className="btn btn-primary w-full">
              {d.auth.forgotSubmit}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
