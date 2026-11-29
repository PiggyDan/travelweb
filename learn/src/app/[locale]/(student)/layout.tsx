import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StudentShell } from "@/components/student-shell";
import { getMe } from "@/lib/backend";
import { href } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

export const metadata: Metadata = { robots: { index: false } };

/** Every page in here needs a signed-in student; the session is checked on the server. */
export default async function StudentLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const me = await getMe();
  if (!me) redirect(`${href(locale, "/login")}?next=${encodeURIComponent(href(locale, "/dashboard"))}`);
  return <StudentShell name={me.student.name}>{children}</StudentShell>;
}
