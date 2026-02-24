"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export interface User {
  id: number
  uuid: string
  first_name: string
  last_name: string
  email: string
  role: "admin" | "seller" | "buyer"
  company_name?: string
  is_verified?: boolean
  avatar_url?: string
  phone?: string
  city?: string
  district?: string
  bio?: string
  business_type?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  register: (data: Record<string, string>) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const savedToken = localStorage.getItem("mwp_token")
    const savedUser = localStorage.getItem("mwp_user")
    if (savedToken && savedUser) {
      setToken(savedToken)
      try {
        setUser(JSON.parse(savedUser))
      } catch {
        localStorage.removeItem("mwp_token")
        localStorage.removeItem("mwp_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const API_BASE = "https://sparkle-pro.co.uk/mwproduce/api"
    const res = await fetch(`${API_BASE}/auth.php?action=login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || "Login failed")
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem("mwp_token", data.token)
    localStorage.setItem("mwp_user", JSON.stringify(data.user))
  }, [])

  const register = useCallback(async (formData: Record<string, string>) => {
    const API_BASE = "https://sparkle-pro.co.uk/mwproduce/api"
    const res = await fetch(`${API_BASE}/auth.php?action=register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || "Registration failed")
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem("mwp_token", data.token)
    localStorage.setItem("mwp_user", JSON.stringify(data.user))
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setUser(null)
    localStorage.removeItem("mwp_token")
    localStorage.removeItem("mwp_user")
    toast.success("Logged out successfully")
    router.push("/login")
  }, [router])

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
