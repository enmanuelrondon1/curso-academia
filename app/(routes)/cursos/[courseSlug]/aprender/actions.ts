// "app/(routes)/cursos/[courseSlug]/aprender/actions.ts"


"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function toggleChapterComplete(
  chapterId: string,
  courseSlug: string,
  isCompleted: boolean
) {
  const session = await auth()

  if (!session?.user) {
    throw new Error("No autorizado")
  }

  const chapter = await prisma.chapter.findUnique({
    where: { id: chapterId },
    include: { course: { include: { purchases: true } } },
  })

  const hasPurchase = chapter?.course.purchases.some(
    (p) => p.userId === session.user.id
  )

  if (!chapter || !hasPurchase) {
    throw new Error("No tienes acceso a este capítulo")
  }

  await prisma.userProgress.upsert({
    where: { userId_chapterId: { userId: session.user.id, chapterId } },
    create: { userId: session.user.id, chapterId, isCompleted },
    update: { isCompleted },
  })

  revalidatePath(`/cursos/${courseSlug}/aprender`)
}