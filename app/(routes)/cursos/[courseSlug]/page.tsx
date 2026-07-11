
// "app/(routes)/cursos/[courseSlug]/page.tsx"
import { CourseDetailView } from "./components/CourseDetailView"

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ courseSlug: string }>
  searchParams: Promise<{ canceled?: string }>
}) {
  const { courseSlug } = await params
  const { canceled } = await searchParams
  return <CourseDetailView slug={courseSlug} canceled={canceled === "true"} />
}