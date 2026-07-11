// "app/(routes)/settings/page.tsx"


import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { SettingsView } from "./components/SettingsView"

export default async function Page() {
  const session = await auth()

  if (!session?.user) {
    redirect("/sign-in")
  }

  return (
    <SettingsView
      name={session.user.name ?? ""}
      email={session.user.email ?? ""}
      role={session.user.role}
    />
  )
}