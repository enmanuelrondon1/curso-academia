// "app/(routes)/teacher/cursos/[courseId]/page.tsx"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { CourseEditorView } from "./components/CourseEditorView"

export default async function Page({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params
  const session = await auth()

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: { chapters: { orderBy: { position: "asc" } } },
  })

  if (!course || course.teacherId !== session?.user.id) {
    notFound()
  }

  return (
    <CourseEditorView
      course={{
        id: course.id,
        title: course.title,
        description: course.description,
        price: course.price ? Number(course.price) : null,
        published: course.published,
      }}
      chapters={course.chapters}
    />
  )
}