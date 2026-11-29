import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { href } from "@/lib/i18n";
import { AuthForm } from "./auth-form";

export function AuthPage({ locale, mode, next }: { locale: Locale; mode: "login" | "register"; next?: string }) {
  const d = getDictionary(locale);
  const register = mode === "register";
  return (
    <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-2 lg:items-center">
      <div className="mx-auto w-full max-w-md">
        <h1 className="display text-4xl text-ink">{register ? d.auth.registerTitle : d.auth.signInTitle}</h1>
        <p className="mt-3 text-ink-2">{register ? d.auth.registerLead : d.auth.signInLead}</p>
        <div className="mt-8">
          <AuthForm mode={mode} next={next} />
        </div>
        <p className="mt-6 text-sm text-ink-3">
          {register ? d.auth.haveAccount : d.auth.noAccount}{" "}
          <Link href={href(locale, register ? "/login" : "/register") + (next ? `?next=${encodeURIComponent(next)}` : "")} className="font-semibold text-accent hover:underline">
            {register ? d.auth.submitSignIn : d.auth.submitRegister}
          </Link>
        </p>
      </div>
      <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper-2 lg:block">
        <Image src="/images/camels-gobi.jpg" alt="" fill sizes="45vw" className="object-cover" />
      </div>
    </div>
  );
}
