// "app/(routes)/cursos/components/CoursesCatalogView.tsx"

import { prisma } from "@/lib/prisma"
import Link from "next/link"

export async function CoursesCatalogView() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: { teacher: { select: { name: true, image: true } } },
  })

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-semibold">Explora nuestros cursos</h1>

      {courses.length === 0 ? (
        <p className="text-muted-foreground">Todavía no hay cursos publicados.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/cursos/${course.slug ?? course.id}`}
              className="flex flex-col rounded-lg border p-4 transition hover:bg-muted"
            >
              <h2 className="font-medium">{course.title}</h2>
              {course.description && (
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {course.description}
                </p>
              )}
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {course.teacher.name}
                </span>
                <span className="font-semibold">
                  {course.price ? `$${course.price.toString()}` : "Gratis"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}