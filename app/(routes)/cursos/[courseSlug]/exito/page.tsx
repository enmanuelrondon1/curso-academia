// "app/(routes)/cursos/[courseSlug]/exito/page.tsx"

import { stripe } from "@/lib/stripe"
import { prisma } from "@/lib/prisma"
import { notFound, redirect } from "next/navigation"
import { SuccessView } from "./components/SuccessView"

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ courseSlug: string }>
  searchParams: Promise<{ session_id?: string }>
}) {
  const { courseSlug } = await params
  const { session_id } = await searchParams

  if (!session_id) {
    redirect(`/cursos/${courseSlug}`)
  }

  const checkoutSession = await stripe.checkout.sessions.retrieve(session_id)

  if (checkoutSession.payment_status !== "paid") {
    redirect(`/cursos/${courseSlug}`)
  }

  const course = await prisma.course.findFirst({
    where: { OR: [{ slug: courseSlug }, { id: courseSlug }] },
  })

  if (!course) {
    notFound()
  }

  return (
    <SuccessView
      courseTitle={course.title}
      courseSlug={course.slug ?? course.id}
    />
  )
}