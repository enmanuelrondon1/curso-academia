// lib/validations/chapter.ts

import { z } from "zod"

export const chapterSchema = z.object({
  title: z.string().min(3, "Mínimo 3 caracteres").max(100),
})

export const youtubeIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]{11}$/, "El ID de YouTube debe tener 11 caracteres")

export type ChapterInput = z.infer<typeof chapterSchema>