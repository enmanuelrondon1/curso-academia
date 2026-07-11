//"app/(routes)/cursos/[courseSlug]/aprender/components/CourseLearnView.tsx"

"use client"

import { useState, useTransition } from "react"
import { YoutubeEmbed } from "@/components/shared/YoutubeEmbed"
import { cn } from "@/lib/utils"
import { CheckCircle2, Circle, PlayCircle } from "lucide-react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { toast } from "sonner"
import { toggleChapterComplete } from "../actions"

type Chapter = {
  id: string
  title: string
  youtubeId: string | null
  isCompleted: boolean
}

type Props = {
  courseId: string
  courseSlug: string
  courseTitle: string
  chapters: Chapter[]
}

export function CourseLearnView({ courseSlug, courseTitle, chapters: initialChapters }: Props) {
  const [chapters, setChapters] = useState(initialChapters)
  const [activeChapterId, setActiveChapterId] = useState(initialChapters[0]?.id ?? null)
  const [isPending, startTransition] = useTransition()

  const activeChapter = chapters.find((c) => c.id === activeChapterId) ?? null
  const completedCount = chapters.filter((c) => c.isCompleted).length
  const progressPercent = chapters.length > 0
    ? Math.round((completedCount / chapters.length) * 100)
    : 0

  function handleToggleComplete(chapterId: string, current: boolean) {
    setChapters((prev) =>
      prev.map((c) => (c.id === chapterId ? { ...c, isCompleted: !current } : c))
    )

    startTransition(async () => {
      try {
        await toggleChapterComplete(chapterId, courseSlug, !current)
      } catch (err) {
        setChapters((prev) =>
          prev.map((c) => (c.id === chapterId ? { ...c, isCompleted: current } : c))
        )
        toast.error(err instanceof Error ? err.message : "Error al actualizar")
      }
    })
  }

  return (
    <div className="grid gap-6 p-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <Link
    href="/mis-cursos"
    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
  >
    <ArrowLeft className="h-4 w-4" />
    Volver a mis cursos  
  </Link>
        <h1 className="text-2xl font-semibold">{courseTitle}</h1>

        {activeChapter?.youtubeId ? (
          <YoutubeEmbed youtubeId={activeChapter.youtubeId} title={activeChapter.title} />
        ) : (
          <div className="flex aspect-video items-center justify-center rounded-lg border bg-muted text-muted-foreground">
            Este capítulo todavía no tiene vídeo
          </div>
        )}

        {activeChapter && (
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium">{activeChapter.title}</h2>
            <button
              onClick={() => handleToggleComplete(activeChapter.id, activeChapter.isCompleted)}
              disabled={isPending}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition",
                activeChapter.isCompleted
                  ? "bg-green-500/10 text-green-600 hover:bg-green-500/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              )}
            >
              <CheckCircle2 className="h-4 w-4" />
              {activeChapter.isCompleted ? "Completado" : "Marcar como completado"}
            </button>
          </div>
        )}
      </div>

      <aside className="space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progreso</span>
            <span className="font-medium">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-green-500 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <h3 className="mb-2 text-sm font-medium text-muted-foreground">
          Contenido del curso
        </h3>
        {chapters.map((chapter) => (
          <button
            key={chapter.id}
            onClick={() => setActiveChapterId(chapter.id)}
            className={cn(
              "flex w-full items-center gap-2 rounded-md p-2 text-left text-sm transition hover:bg-muted",
              activeChapterId === chapter.id && "bg-muted font-medium"
            )}
          >
            {chapter.isCompleted ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
            )}
            {chapter.title}
          </button>
        ))}
      </aside>
    </div>
  )
}