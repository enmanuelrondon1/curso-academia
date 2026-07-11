// "app/(routes)/cursos/[courseSlug]/components/CourseDetailView.tsx"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { createCheckoutSession } from "../actions"
import { BuyButton } from "./BuyButton"
import { YoutubeEmbed } from "@/components/shared/YoutubeEmbed"

type Props = {
  slug: string
  canceled?: boolean
}

export async function CourseDetailView({ slug, canceled }: Props) {
  const session = await auth()

  const course = await prisma.course.findFirst({
    where: {
      OR: [{ slug }, { id: slug }],
      published: true,
    },
    include: {
      teacher: { select: { name: true, image: true } },
      chapters: {
        where: { published: true, isFree: true },
        orderBy: { position: "asc" },
      },
    },
  })

  if (!course) {
    notFound()
  }

  const purchase = session?.user
    ? await prisma.purchase.findUnique({
        where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
      })
    : null

  return (
    <div className="mx-auto max-w-3xl p-6">
      {canceled && (
        <div className="mb-4 rounded-md bg-amber-500/10 px-4 py-2 text-sm text-amber-600">
          El pago fue cancelado. Puedes intentarlo de nuevo cuando quieras.
        </div>
      )}

      <h1 className="text-3xl font-semibold">{course.title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Instructor: {course.teacher.name}
      </p>
      {course.description && (
        <p className="mt-6 whitespace-pre-line text-muted-foreground">
          {course.description}
        </p>
      )}

      {course.chapters.length > 0 && (
        <div className="mt-6 space-y-4">
          <h2 className="text-lg font-medium">Capítulos de muestra</h2>
          {course.chapters.map((chapter) => (
            <div key={chapter.id} className="space-y-2">
              <p className="text-sm font-medium">{chapter.title}</p>
              {chapter.youtubeId && (
                <YoutubeEmbed youtubeId={chapter.youtubeId} title={chapter.title} />
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between rounded-lg border p-4">
        {purchase ? (
          <>
            <span className="flex items-center gap-2 text-sm font-medium text-green-600">
              Ya tienes acceso a este curso
            </span>
            <Button
              render={<Link href={`/cursos/${course.slug ?? course.id}/aprender`} />}
              nativeButton={false}
            >
              Ir al curso
            </Button>
          </>
        ) : (
          <>
            <span className="text-2xl font-semibold">
              {course.price ? `$${course.price.toString()}` : "Gratis"}
            </span>
            {session?.user ? (
              <form action={createCheckoutSession.bind(null, course.id)}>
                <BuyButton />
              </form>
            ) : (
              <Button render={<Link href="/sign-in" />} nativeButton={false}>
                Inicia sesión para comprar
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  )
}