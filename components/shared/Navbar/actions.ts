// "app/(routes)/(root)/components/Navbar/actions.ts"
"use server"

import { signOut } from "@/auth"

export async function signOutAction() {
  await signOut({ redirectTo: "/" })
}