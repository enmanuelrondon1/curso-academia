"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Sun className="h-4 w-4 scale-100 rotate-0 dark:scale-0 dark:-rotate-90 transition-all" />
      <Moon className="absolute h-4 w-4 scale-0 rotate-90 dark:scale-100 dark:rotate-0 transition-all" />
      <span className="sr-only">Cambiar tema</span>
    </Button>
  )
}