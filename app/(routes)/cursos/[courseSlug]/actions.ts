// "app/(routes)/cursos/[courseSlug]/actions.ts"

"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { stripe } from "@/lib/stripe"
import { redirect } from "next/navigation"

export async function createCheckoutSession(courseId: string) {
  const session = await auth()

  if (!session?.user) {
    redirect("/sign-in")
  }

  const course = await prisma.course.findUnique({ where: { id: courseId } })

  if (!course || !course.published || !course.price) {
    throw new Error("Curso no disponible para compra")
  }

  const existingPurchase = await prisma.purchase.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId } },
  })

  if (existingPurchase) {
    redirect(`/cursos/${course.slug ?? course.id}/aprender`)
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: course.title,
            description: course.description ?? undefined,
          },
          unit_amount: Math.round(Number(course.price) * 100),
        },
        quantity: 1,
      },
    ],
    metadata: {
      userId: session.user.id,
      courseId: course.id,
    },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/cursos/${course.slug ?? course.id}/exito?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cursos/${course.slug ?? course.id}?canceled=true`,
  })

  if (!checkoutSession.url) {
    throw new Error("No se pudo crear la sesión de pago")
  }

  redirect(checkoutSession.url)
}
