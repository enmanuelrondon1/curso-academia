// "app/(auth)/sign-in/components/SignInView.tsx"
import { signIn } from "@/auth"
import { Button } from "@/components/ui/button"

export function SignInView() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm space-y-4 rounded-lg border p-8 text-center">
        <h1 className="text-2xl font-semibold">Inicia sesión</h1>
        <p className="text-muted-foreground text-sm">
          Accede a tu cuenta para continuar
        </p>
        <form
          action={async () => {
            "use server"
            await signIn("google", { redirectTo: "/" })
          }}
        >
          <Button type="submit" className="w-full">
            Continuar con Google
          </Button>
        </form>
      </div>
    </div>
  )
}