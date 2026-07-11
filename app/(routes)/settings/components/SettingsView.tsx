// "app/(routes)/settings/components/SettingsView.tsx"

import { SignOutButton } from "@/components/shared/SignOutButton"

type Props = {
  name: string
  email: string
  role: string
}

export function SettingsView({ name, email, role }: Props) {
  return (
    <div className="mx-auto max-w-md space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Ajustes</h1>

      <div className="space-y-3 rounded-lg border p-4">
        <div>
          <p className="text-xs text-muted-foreground">Nombre</p>
          <p>{name}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Email</p>
          <p>{email}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Rol</p>
          <p>{role === "TEACHER" ? "Profesor" : "Estudiante"}</p>
        </div>
      </div>

      <SignOutButton />
    </div>
  )
}