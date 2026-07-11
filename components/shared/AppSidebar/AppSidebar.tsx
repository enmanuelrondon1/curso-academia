//"app/(routes)/(root)/components/AppSidebar/AppSidebar.tsx"
"use client"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar"
import { House } from "lucide-react"
import Link from "next/link"
import { routes, routesTeacher } from "./AppSidebar.data"

interface AppSidebarProps {
  role?: string | null
}

export function AppSidebar({ role }: AppSidebarProps) {
  const { state } = useSidebar()
  const isTeacher = role === "TEACHER" || role === "ADMIN"

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="">
        <SidebarHeader>
          <Link href="/" className="flex flex-row items-center">
            EnmaLMS
          </Link>
        </SidebarHeader>
        <SidebarGroup>
          <SidebarGroupLabel>Plataforma</SidebarGroupLabel>
          <SidebarMenu className="space-y-2">
            {routes.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  render={
                    <Link href={item.url} className="flex items-center gap-2" />
                  }
                >
                  <div className="rounded-lg bg-violet-400 p-1 text-white">
                    <item.icon className="h-4 w-4" />
                  </div>
                  {state === "expanded" && <span>{item.title}</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          {isTeacher && (
            <SidebarMenu className="mt-4">
              <SidebarGroupLabel>Profesor</SidebarGroupLabel>
              <SidebarMenuSub>
                {routesTeacher.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuSubButton
                      href={item.url}
                      className="transition hover:bg-muted"
                    >
                      <div className="rounded-lg text-white bg-slate-400 p-1 ">
                        <item.icon className="h-4 w-4" />
                      </div>
                      {item.title}
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenuSub>
            </SidebarMenu>
          )}
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}