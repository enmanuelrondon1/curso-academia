// components/shared/InlineEdit/InlineEditText.tsx

"use client"

import { useState, useTransition, useRef } from "react"
import { cn } from "@/lib/utils"

type Props = {
  value: string
  onSave: (value: string) => Promise<void>
  placeholder?: string
  as?: "input" | "textarea"
  type?: "text" | "number"
  className?: string
  displayClassName?: string
}

export function InlineEditText({
  value,
  onSave,
  placeholder = "Sin definir",
  as = "input",
  type = "text",
  className,
  displayClassName,
}: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null)

  function handleSave() {
    if (draft === value) {
      setEditing(false)
      return
    }

    startTransition(async () => {
      try {
        await onSave(draft)
        setError(null)
        setEditing(false)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al guardar")
      }
    })
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && as === "input") {
      e.preventDefault()
      handleSave()
    }
    if (e.key === "Escape") {
      setDraft(value)
      setError(null)
      setEditing(false)
    }
  }

  if (!editing) {
    return (
      <button
        type="button"
        onClick={() => setEditing(true)}
        className={cn(
          "block w-full rounded-md px-2 py-1 text-left transition hover:bg-muted",
          !value && "text-muted-foreground italic",
          displayClassName
        )}
      >
        {value || placeholder}
      </button>
    )
  }

  const Field = as === "textarea" ? "textarea" : "input"

  return (
    <div className="space-y-1">
      <Field
        ref={ref as any}
        type={as === "input" ? type : undefined}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        autoFocus
        disabled={isPending}
        className={cn(
          "w-full rounded-md border bg-background px-2 py-1 outline-none focus:ring-2 focus:ring-ring",
          className
        )}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
      {isPending && (
        <p className="text-xs text-muted-foreground">Guardando...</p>
      )}
    </div>
  )
}
