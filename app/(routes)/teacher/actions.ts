//app/(routes)/teacher/actions.ts


"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { generateSlug } from "@/lib/slug"
import { courseSchema, courseFieldSchemas } from "@/lib/validations/course"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { chapterSchema } from "@/lib/validations/chapter"
import { extractYoutubeId } from "@/lib/youtube"


export async function toggleChapterFree(
  chapterId: string,
  courseId: string,
  isFree: boolean
) {
  await assertTeacherOwnsCourse(courseId)

  await prisma.chapter.update({
    where: { id: chapterId },
    data: { isFree },
  })

  revalidatePath(`/teacher/cursos/${courseId}`)
}


export async function createCourse(formData: FormData) {
  const session = await auth()

  if (!session?.user || session.user.role !== "TEACHER") {
    throw new Error("No autorizado")
  }


  
  const raw = {
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    price: formData.get("price") || undefined,
  }

  const parsed = courseSchema.safeParse(raw)

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0].message)
  }

  const baseSlug = generateSlug(parsed.data.title)
  let slug = baseSlug
  let counter = 1

  while (await prisma.course.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${counter}`
    counter++
  }

  const course = await prisma.course.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      price: parsed.data.price,
      slug,
      teacherId: session.user.id,
    },
  })

  revalidatePath("/teacher")
  redirect(`/teacher/cursos/${course.id}`)
}

export async function updateCourseField(
  courseId: string,
  field: "title" | "description" | "price",
  value: string
) {
  const session = await auth()

  if (!session?.user || session.user.role !== "TEACHER") {
    throw new Error("No autorizado")
  }

  const course = await prisma.course.findUnique({ where: { id: courseId } })

  if (!course || course.teacherId !== session.user.id) {
    throw new Error("Curso no encontrado")
  }

  const schema = courseFieldSchemas[field]
  const rawValue = value.trim() === "" ? null : value
  const parsed = schema.safeParse(field === "price" ? rawValue : rawValue ?? "")

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0].message)
  }

  const data: Record<string, unknown> = { [field]: parsed.data }

  if (field === "title" && typeof parsed.data === "string") {
    const baseSlug = generateSlug(parsed.data)
    let slug = baseSlug
    let counter = 1
    while (
      await prisma.course.findFirst({ where: { slug, NOT: { id: courseId } } })
    ) {
      slug = `${baseSlug}-${counter}`
      counter++
    }
    data.slug = slug
  }

  await prisma.course.update({
    where: { id: courseId },
    data,
  })

  revalidatePath(`/teacher/cursos/${courseId}`)
}
export async function toggleCoursePublished(
  courseId: string,
  published: boolean
) {
  const session = await auth()

  if (!session?.user || session.user.role !== "TEACHER") {
    throw new Error("No autorizado")
  }

  const course = await prisma.course.findUnique({ where: { id: courseId } })

  if (!course || course.teacherId !== session.user.id) {
    throw new Error("Curso no encontrado")
  }

  await prisma.course.update({
    where: { id: courseId },
    data: { published },
  })

  revalidatePath(`/teacher/cursos/${courseId}`)
}



async function assertTeacherOwnsCourse(courseId: string) {
  const session = await auth()

  if (!session?.user || session.user.role !== "TEACHER") {
    throw new Error("No autorizado")
  }

  const course = await prisma.course.findUnique({ where: { id: courseId } })

  if (!course || course.teacherId !== session.user.id) {
    throw new Error("Curso no encontrado")
  }

  return course
}

export async function createChapter(courseId: string, formData: FormData) {
  await assertTeacherOwnsCourse(courseId)

  const title = formData.get("title") as string
  const parsed = chapterSchema.safeParse({ title })

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0].message)
  }

  const lastChapter = await prisma.chapter.findFirst({
    where: { courseId },
    orderBy: { position: "desc" },
  })

  await prisma.chapter.create({
    data: {
      title: parsed.data.title,
      courseId,
      position: (lastChapter?.position ?? -1) + 1,
    },
  })

  revalidatePath(`/teacher/cursos/${courseId}`)
}

export async function updateChapterVideo(
  chapterId: string,
  courseId: string,
  input: string
) {
  await assertTeacherOwnsCourse(courseId)

  const youtubeId = extractYoutubeId(input)

  if (!youtubeId) {
    throw new Error("No se pudo reconocer el vídeo de YouTube")
  }

  await prisma.chapter.update({
    where: { id: chapterId },
    data: { youtubeId },
  })

  revalidatePath(`/teacher/cursos/${courseId}`)
}

export async function toggleChapterPublished(
  chapterId: string,
  courseId: string,
  published: boolean
) {
  await assertTeacherOwnsCourse(courseId)

  await prisma.chapter.update({
    where: { id: chapterId },
    data: { published },
  })

  revalidatePath(`/teacher/cursos/${courseId}`)
}

export async function deleteChapter(chapterId: string, courseId: string) {
  await assertTeacherOwnsCourse(courseId)

  await prisma.chapter.delete({ where: { id: chapterId } })

  revalidatePath(`/teacher/cursos/${courseId}`)
}

export async function updateChapterTitle(
  chapterId: string,
  courseId: string,
  title: string
) {
  await assertTeacherOwnsCourse(courseId)

  const parsed = chapterSchema.safeParse({ title })

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0].message)
  }

  await prisma.chapter.update({
    where: { id: chapterId },
    data: { title: parsed.data.title },
  })

  revalidatePath(`/teacher/cursos/${courseId}`)
}