// "app/(routes)/(root)/components/HomeView.tsx"


import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { GraduationCap } from "lucide-react"

export async function HomeView() {
  const featuredCourses = await prisma.course.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 3,
    include: { teacher: { select: { name: true } } },
  })

  return (
    <div className="mx-auto max-w-5xl space-y-16 p-6">
      <section className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="rounded-full bg-primary/10 p-3">
          <GraduationCap className="h-8 w-8 text-primary" />
        </div>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight">
          Aprende las habilidades que necesitas para avanzar tu carrera
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Cursos prácticos creados por profesionales, a tu propio ritmo, con acceso de por vida.
        </p>
        <div className="mt-2 flex gap-3">
          <Button size="lg" render={<Link href="/cursos" />} nativeButton={false}>
            Explorar cursos
          </Button>
          <Button
            size="lg"
            variant="outline"
            render={<Link href="/sign-in" />}
            nativeButton={false}
          >
            Crear cuenta
          </Button>
        </div>
      </section>

      {featuredCourses.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Cursos destacados</h2>
            <Link href="/cursos" className="text-sm text-muted-foreground underline">
              Ver todos
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <Link
                key={course.id}
                href={`/cursos/${course.slug ?? course.id}`}
                className="flex flex-col rounded-lg border p-4 transition hover:bg-muted"
              >
                <h3 className="font-medium">{course.title}</h3>
                {course.description && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {course.description}
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{course.teacher.name}</span>
                  <span className="font-semibold">
                    {course.price ? `$${course.price.toString()}` : "Gratis"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
