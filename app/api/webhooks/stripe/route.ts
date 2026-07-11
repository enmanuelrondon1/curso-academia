// app/api/webhooks/stripe/route.ts

import { stripe } from "@/lib/stripe"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { NextResponse } from "next/server"
import Stripe from "stripe"

export async function POST(req: Request) {
  const body = await req.text()
  const signature = (await headers()).get("stripe-signature")

  if (!signature) {
    return new NextResponse("Falta la firma de Stripe", { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error("Webhook signature error:", err)
    return new NextResponse("Firma inválida", { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session

    const userId = session.metadata?.userId
    const courseId = session.metadata?.courseId

    if (!userId || !courseId) {
      console.error("Faltan metadata en la sesión de Stripe")
      return new NextResponse("Metadata incompleta", { status: 400 })
    }

    await prisma.purchase.upsert({
      where: { userId_courseId: { userId, courseId } },
      create: {
        userId,
        courseId,
        stripeSessionId: session.id,
        amount: (session.amount_total ?? 0) / 100,
      },
      update: {},
    })
  }

  return new NextResponse(null, { status: 200 })
}