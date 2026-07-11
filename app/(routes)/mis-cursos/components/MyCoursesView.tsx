// "app/(routes)/mis-cursos/components/MyCoursesView.tsx"

import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { cn } from "@/lib/utils"

type Props = {
  userId: string
}

export async function MyCoursesView({ userId }: Props) {
  const purchases = await prisma.purchase.findMany({
    where: { userId },
    include: {
      course: {
        include: {
          chapters: {
            where: { published: true },
            include: {
              progress: { where: { userId } },
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-2xl font-semibold">Mis cursos</h1>

      {purchases.length === 0 ? (
        <p className="text-muted-foreground">
          Todavía no has comprado ningún curso.{" "}
          <Link href="/cursos" className="underline">
            Explora el catálogo
          </Link>
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {purchases.map(({ course }) => {
            const total = course.chapters.length
            const completed = course.chapters.filter(
              (c) => c.progress[0]?.isCompleted
            ).length
            const percent = total > 0 ? Math.round((completed / total) * 100) : 0

            return (
              <Link
                key={course.id}
                href={`/cursos/${course.slug ?? course.id}/aprender`}
                className="flex flex-col gap-3 rounded-lg border p-4 transition hover:bg-muted"
              >
                <h2 className="font-medium">{course.title}</h2>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{completed} de {total} capítulos</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "h-full transition-all",
                        percent === 100 ? "bg-green-500" : "bg-primary"
                      )}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {percent === 100 && (
                  <span className="w-fit rounded-full bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-600">
                    Completado
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}