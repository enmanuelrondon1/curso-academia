// "app/(routes)/cursos/[courseSlug]/exito/components/SuccessView.tsx"

import { CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type Props = {
  courseTitle: string
  courseSlug: string
}

export function SuccessView({ courseTitle, courseSlug }: Props) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 p-6 pt-24 text-center">
      <CheckCircle2 className="h-16 w-16 text-green-500" />
      <h1 className="text-2xl font-semibold">¡Compra exitosa!</h1>
      <p className="text-muted-foreground">
        Ya tienes acceso a <strong>{courseTitle}</strong>. Puedes comenzar a aprender ahora mismo.
      </p>

      <div className="mt-4 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
        <Button
          render={<Link href={`/cursos/${courseSlug}/aprender`} />}
          nativeButton={false}
        >
          Comenzar el curso
        </Button>
        <Button
          variant="outline"
          render={<Link href="/cursos" />}
          nativeButton={false}
        >
          Volver al catálogo
        </Button>
      </div>
    </div>
  )
}