// "app/(routes)/cursos/[courseSlug]/aprender/page.tsx"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { notFound, redirect } from "next/navigation"
import { CourseLearnView } from "./components/CourseLearnView"

export default async function Page({
  params,
}: {
  params: Promise<{ courseSlug: string }>
}) {
  const { courseSlug } = await params
  const session = await auth()

  if (!session?.user) {
    redirect("/sign-in")
  }

  const course = await prisma.course.findFirst({
    where: {
      OR: [{ slug: courseSlug }, { id: courseSlug }],
      published: true,
    },
    include: {
      chapters: {
        where: { published: true },
        orderBy: { position: "asc" },
        include: {
          progress: {
            where: { userId: session.user.id },
          },
        },
      },
    },
  })

  if (!course) {
    notFound()
  }

  const purchase = await prisma.purchase.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  })

  if (!purchase) {
    redirect(`/cursos/${course.slug ?? course.id}`)
  }

  const chapters = course.chapters.map((chapter) => ({
    id: chapter.id,
    title: chapter.title,
    youtubeId: chapter.youtubeId,
    isCompleted: chapter.progress[0]?.isCompleted ?? false,
  }))

  return (
    <CourseLearnView
      courseId={course.id}
      courseSlug={course.slug ?? course.id}
      courseTitle={course.title}
      chapters={chapters}
    />
  )
}