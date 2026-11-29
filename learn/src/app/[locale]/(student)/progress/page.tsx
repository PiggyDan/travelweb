import { ProgressView } from "@/components/student-views";
import { COURSES, toOutline } from "@/content/catalog";

export default function Page() {
  return <ProgressView courses={COURSES.filter((c) => c.status === "published").map(toOutline)} />;
}
