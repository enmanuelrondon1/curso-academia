// "app/(routes)/teacher/page.tsx"

import  {auth } from "@/auth"
import { TeacherDashboardView } from "./components/TeacherDashboardView"

export default async function Page() {
  const session = await auth()

  return <TeacherDashboardView userId={session!.user.id} />
}