//lib/validations/course.ts
import { z } from "zod"

export const courseSchema = z.object({
  title: z.string().min(3, "El título debe tener al menos 3 caracteres").max(100),
  description: z.string().max(1000).optional(),
  price: z.coerce.number().min(0, "El precio no puede ser negativo").optional(),
})

export const courseFieldSchemas = {
  title: z.string().min(3, "Mínimo 3 caracteres").max(100),
  description: z.string().max(1000).nullable(),
  price: z.coerce.number().min(0, "No puede ser negativo").nullable(),
}

export type CourseInput = z.infer<typeof courseSchema>
export type CourseField = keyof typeof courseFieldSchemas