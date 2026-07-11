//app/(routes)/(root)/components/Navbar/Navbar.tsx

import { auth } from "@/auth"
import { Button } from "@/components/ui/button"
import { UserMenu } from "@/components/shared/Navbar/UserMenu"
import { ModeToggle } from "@/components/shared/ModeToggle"
import Link from "next/link"


export async function Navbar() {
  const session = await auth()

  return (
    <header className="flex items-center justify-between border-b p-4">
      <span className="font-bold">Curso Academia</span>

      <div className="flex items-center gap-3">
        <ModeToggle />
        {session?.user ? (
          <UserMenu
            name={session.user.name ?? "Usuario"}
            email={session.user.email ?? ""}
            image={session.user.image}
          />
        ) : (
          <Button render={<Link href="/sign-in" />} nativeButton={false}>
  Iniciar sesión
</Button>
        )}
      </div>
    </header>
  )
}