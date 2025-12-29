"use client"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { createClient } from "@/lib/supabase/client"
import type { User as AuthUser } from "@supabase/supabase-js"
import type { User } from "./types"

interface AuthState {
  user: User | null
  isLoading: boolean
}

interface AuthContextType {
  state: AuthState
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, fullName: string, phone: string, address: string) => Promise<boolean>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
  })

  const supabase = createClient()

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (session?.user) {
        await loadUserProfile(session.user)
      } else {
        setState({ user: null, isLoading: false })
      }
    }

    getInitialSession()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await loadUserProfile(session.user)
      } else {
        setState({ user: null, isLoading: false })
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const loadUserProfile = async (authUser: AuthUser) => {
    try {
      const { data: profile } = await supabase.from("profiles").select("*").eq("id", authUser.id).single()

      const user: User = {
        id: authUser.id,
        email: authUser.email!,
        profile: profile || undefined,
      }

      setState({ user, isLoading: false })
    } catch (error) {
      console.error("Error loading profile:", error)
      setState({ user: { id: authUser.id, email: authUser.email! }, isLoading: false })
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true }))

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.error("Login error:", error)
        setState((prev) => ({ ...prev, isLoading: false }))
        return false
      }

      return true
    } catch (error) {
      console.error("Login error:", error)
      setState((prev) => ({ ...prev, isLoading: false }))
      return false
    }
  }

  const register = async (
    email: string,
    password: string,
    fullName: string,
    phone: string,
    address: string,
  ): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true }))

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || window.location.origin,
          data: {
            full_name: fullName,
            phone,
            address,
          },
        },
      })

      if (error) {
        console.error("Registration error:", error)
        setState((prev) => ({ ...prev, isLoading: false }))
        return false
      }

      // Create profile if user was created
      if (data.user) {
        await supabase.from("profiles").insert({
          id: data.user.id,
          full_name: fullName,
          phone,
          address,
        })
      }

      setState((prev) => ({ ...prev, isLoading: false }))
      return true
    } catch (error) {
      console.error("Registration error:", error)
      setState((prev) => ({ ...prev, isLoading: false }))
      return false
    }
  }

  const logout = async () => {
    try {
      // Sign out locally (client)
      await supabase.auth.signOut()

      // Also notify the server to clear any server-side auth cookies
      try {
        await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
      } catch (err) {
        // Non-fatal: log and continue
        console.warn("Failed to notify server about logout:", err)
      }
    } catch (err) {
      console.error("Error during logout:", err)
    } finally {
      setState({ user: null, isLoading: false })
    }
  }

  return <AuthContext.Provider value={{ state, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
