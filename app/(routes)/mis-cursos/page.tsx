//"app/(routes)/mis-cursos/page.tsx"

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { MyCoursesView } from "./components/MyCoursesView"

export default async function Page() {
  const session = await auth()

  if (!session?.user) {
    redirect("/sign-in")
  }

  return <MyCoursesView userId={session.user.id} />
}