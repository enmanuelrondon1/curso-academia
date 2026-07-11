//app/layout.tsx
import { Space_Grotesk } from "next/font/google"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { auth } from "@/auth"

import { ThemeProvider } from "@/components/theme-provider"
import {Toaster} from "@/components/ui/sonner"
import { cn } from "@/lib/utils"
import { AppSidebar } from "@/components/shared/AppSidebar"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

export const metadata = {
  title: "Curso Academia",
  description: "Aprende las habilidades que necesitas para avanzar tu carrera",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await auth()

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", spaceGrotesk.variable)}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            <AppSidebar role={session?.user?.role} />
            <SidebarInset className="flex min-h-svh flex-col">
              <SidebarTrigger className="m-2" />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </SidebarInset>
          </SidebarProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}