// "app/(routes)/teacher/cursos/[courseId]/components/CourseEditorView.tsx"

"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { InlineEditText } from "@/components/shared/InlineEdit/InlineEditText"
import { updateCourseField, toggleCoursePublished } from "../../../actions"
import { ChaptersList } from "./ChaptersList"
import { ArrowLeft } from "lucide-react"

type Props = {
  course: {
    id: string
    title: string
    description: string | null
    price: number | null
    published: boolean
  }
  chapters: {
    id: string
    title: string
    youtubeId: string | null
    published: boolean
    position: number
    isFree: boolean
  }[]
}

export function CourseEditorView({ course, chapters }: Props) {
  const [published, setPublished] = useState(course.published)
  const [isPending, startTransition] = useTransition()

  function handleTogglePublished(checked: boolean) {
    setPublished(checked)
    startTransition(async () => {
      try {
        await toggleCoursePublished(course.id, checked)
        toast.success(checked ? "Curso publicado" : "Curso en borrador")
      } catch (err) {
        setPublished(!checked)
        toast.error("Error al actualizar")
      }
    })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Link
          href="/teacher"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a mis cursos
        </Link>
        <span
          className={
            published
              ? "rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-600"
              : "rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
          }
        >
          {published ? "Publicado" : "Borrador"}
        </span>

        <div className="flex items-center gap-2">
          <Label htmlFor="published">Publicar curso</Label>
          <Switch
            id="published"
            checked={published}
            onCheckedChange={handleTogglePublished}
            disabled={isPending}
          />
        </div>
      </div>

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground">Título</Label>
        <InlineEditText
          value={course.title}
          displayClassName="text-2xl font-semibold"
          onSave={async (value) => {
            await updateCourseField(course.id, "title", value)
            toast.success("Título actualizado")
          }}
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground">Descripción</Label>
        <InlineEditText
          value={course.description ?? ""}
          as="textarea"
          placeholder="Agrega una descripción para tu curso"
          onSave={async (value) => {
            await updateCourseField(course.id, "description", value)
            toast.success("Descripción actualizado")
          }}
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground">Precio (USD)</Label>
        <InlineEditText
          value={course.price?.toString() ?? ""}
          type="number"
          placeholder="Gratis"
          onSave={async (value) => {
            await updateCourseField(course.id, "price", value)
            toast.success("Precio actualizado")
          }}
        />
      </div>

      <div className="space-y-3 border-t pt-6">
        <h2 className="text-lg font-semibold">Capítulos</h2>
        <ChaptersList courseId={course.id} chapters={chapters} />
      </div>
    </div>
  )
}
