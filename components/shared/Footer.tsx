//componnets/Footer.tsx
export function Footer() {
  return (
    <footer className="border-t p-4 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} Curso Academia. Todos los derechos reservados.
    </footer>
  )
}