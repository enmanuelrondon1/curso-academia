import { createCourse } from "../../../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function NewCourseView() {
  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-semibold">Crear nuevo curso</h1>

      <form action={createCourse} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="title">Título</Label>
          <Input id="title" name="title" required placeholder="Ej: Introducción a Next.js" />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="description">Descripción</Label>
          <Textarea id="description" name="description" placeholder="¿Qué va a aprender el estudiante?" />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="price">Precio (USD)</Label>
          <Input id="price" name="price" type="number" step="0.01" min="0" placeholder="0.00" />
        </div>

        <Button type="submit">Crear curso</Button>
      </form>
    </div>
  )
}