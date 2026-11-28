import { redirect } from "next/navigation";

/** Moved into the Business Hub; kept so old links and bookmarks still work. */
export default function MovedPage() {
  redirect("/admin/support");
}
