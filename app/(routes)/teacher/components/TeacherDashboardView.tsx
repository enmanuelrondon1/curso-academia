// "app/(routes)/teacher/components/TeacherDashboardView.tsx"

import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type Props = {
  userId: string
}

export async function TeacherDashboardView({ userId }: Props) {
  const courses = await prisma.course.findMany({
    where: { teacherId: userId },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Mis cursos</h1>
        <Button
          render={<Link href="/teacher/cursos/nuevo" />}
          nativeButton={false}
        >
          + Nuevo curso
        </Button>
      </div>

      {courses.length === 0 ? (
        <p className="text-muted-foreground">
          Todavía no tienes cursos creados.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/teacher/cursos/${course.id}`}
              className="rounded-lg border p-4 transition hover:bg-muted"
            >
              <h2 className="font-medium">{course.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {course.published ? "Publicado" : "Borrador"}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
