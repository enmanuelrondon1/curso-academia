//"app/(routes)/teacher/cursos/[courseId]/components/ChaptersList.tsx"

"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { InlineEditText } from "@/components/shared/InlineEdit/InlineEditText"
import { YoutubeEmbed } from "@/components/shared/YoutubeEmbed"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import {
  createChapter,
  updateChapterTitle,
  updateChapterVideo,
  toggleChapterPublished,
  toggleChapterFree,
  deleteChapter,
} from "../../../actions"

type Chapter = {
  id: string
  title: string
  youtubeId: string | null
  published: boolean
  isFree: boolean
  position: number
}

type Props = {
  courseId: string
  chapters: Chapter[]
}

export function ChaptersList({ courseId, chapters }: Props) {
  const [newTitle, setNewTitle] = useState("")
  const [isPending, startTransition] = useTransition()

  function handleCreate() {
    if (!newTitle.trim()) return
    const formData = new FormData()
    formData.set("title", newTitle)

    startTransition(async () => {
      try {
        await createChapter(courseId, formData)
        setNewTitle("")
        toast.success("Capítulo agregado")
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Error al crear el capítulo")
      }
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Título del nuevo capítulo (ej: Introducción)"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
        />
        <Button onClick={handleCreate} disabled={isPending || !newTitle.trim()}>
          Agregar
        </Button>
      </div>

      <div className="space-y-3">
        {chapters.map((chapter) => (
          <ChapterItem key={chapter.id} courseId={courseId} chapter={chapter} />
        ))}
      </div>
    </div>
  )
}

function ChapterItem({ courseId, chapter }: { courseId: string; chapter: Chapter }) {
  const [isPending, startTransition] = useTransition()
  const [published, setPublished] = useState(chapter.published)
  const [isFree, setIsFree] = useState(chapter.isFree)

  function handleTogglePublished(checked: boolean) {
    setPublished(checked)
    startTransition(async () => {
      try {
        await toggleChapterPublished(chapter.id, courseId, checked)
        toast.success(checked ? "Capítulo publicado" : "Capítulo en borrador")
      } catch (err) {
        setPublished(!checked)
        toast.error(err instanceof Error ? err.message : "Error al actualizar")
      }
    })
  }

  function handleToggleFree(checked: boolean) {
    setIsFree(checked)
    startTransition(async () => {
      try {
        await toggleChapterFree(chapter.id, courseId, checked)
        toast.success(checked ? "Capítulo gratuito" : "Capítulo de pago")
      } catch (err) {
        setIsFree(!checked)
        toast.error("Error al actualizar")
      }
    })
  }

  function handleDelete() {
    if (!confirm(`¿Eliminar el capítulo "${chapter.title}"?`)) return
    startTransition(async () => {
      try {
        await deleteChapter(chapter.id, courseId)
        toast.success("Capítulo eliminado")
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Error al eliminar")
      }
    })
  }

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">
          #{chapter.position + 1}
        </span>
        <div className="flex-1">
          <InlineEditText
            value={chapter.title}
            displayClassName="font-medium"
            onSave={async (value) => {
              await updateChapterTitle(chapter.id, courseId, value)
              toast.success("Título actualizado")
            }}
          />
        </div>

        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground">Gratis</span>
          <Switch checked={isFree} onCheckedChange={handleToggleFree} disabled={isPending} />
        </div>

        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground">Publicado</span>
          <Switch checked={published} onCheckedChange={handleTogglePublished} disabled={isPending} />
        </div>

        <button
          onClick={handleDelete}
          className="text-muted-foreground transition hover:text-destructive"
          disabled={isPending}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {chapter.youtubeId ? (
        <YoutubeEmbed youtubeId={chapter.youtubeId} title={chapter.title} />
      ) : (
        <VideoUrlInput chapterId={chapter.id} courseId={courseId} />
      )}
    </div>
  )
}

function VideoUrlInput({ chapterId, courseId }: { chapterId: string; courseId: string }) {
  const [value, setValue] = useState("")
  const [isPending, startTransition] = useTransition()

  function handleSubmit() {
    startTransition(async () => {
      try {
        await updateChapterVideo(chapterId, courseId, value)
        toast.success("Vídeo agregado")
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "No se pudo reconocer el vídeo")
      }
    })
  }

  return (
    <div className="flex gap-2">
      <Input
        placeholder="Pega la URL o ID de YouTube"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <Button size="sm" onClick={handleSubmit} disabled={isPending || !value.trim()}>
        Guardar
      </Button>
    </div>
  )
}