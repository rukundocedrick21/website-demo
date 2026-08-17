import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export type SessionUser = {
  id: string
  name: string
  email: string
  role: string
  location?: string | null
  image?: string | null
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null
  return session.user as unknown as SessionUser
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser()
  if (!user) redirect("/sign-in")
  return user
}

export async function requireSeller(): Promise<SessionUser> {
  const user = await requireUser()
  if (user.role !== "seller" && user.role !== "admin") redirect("/")
  return user
}

export function isAdminOrSeller(role?: string | null) {
  return role === "seller" || role === "admin"
}
