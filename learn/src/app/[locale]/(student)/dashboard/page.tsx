import { DashboardView } from "@/components/student-views";
import { COURSES, toOutline } from "@/content/catalog";
import { backendGet, getMe, type OrderSummary } from "@/lib/backend";

export default async function Page() {
  const [me, orders] = await Promise.all([getMe(), backendGet<OrderSummary[]>("/api/learn/orders")]);
  const open = (orders.data ?? []).filter((o) => ["pending_payment", "payment_submitted", "under_verification"].includes(o.status));
  return (
    <DashboardView
      name={me?.student.name ?? ""}
      courses={COURSES.filter((c) => c.status === "published").map(toOutline)}
      enrollments={me?.enrollments ?? []}
      orders={open.map((o) => ({ reference: o.reference, courseSlug: o.courseSlug, status: o.status }))}
    />
  );
}
