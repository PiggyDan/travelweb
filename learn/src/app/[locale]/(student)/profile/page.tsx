import { ProfileView } from "@/components/student-views";
import { getMe } from "@/lib/backend";

export default async function Page() {
  const me = await getMe();
  if (!me) return null;
  return <ProfileView name={me.student.name} email={me.student.email} createdAt={me.student.createdAt} />;
}
