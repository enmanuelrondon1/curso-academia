//"app/(routes)/cursos/[courseSlug]/components/BuyButton.tsx"


"use client"

import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"

export function BuyButton() {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Redirigiendo..." : "Comprar"}
    </Button>
  )
}