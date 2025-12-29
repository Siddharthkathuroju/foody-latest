import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST() {
  try {
    const supabase = await createClient()

    // Server-side sign out will clear the auth cookie set for server requests
    await supabase.auth.signOut()

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("/api/auth/logout error:", err)
    return NextResponse.json({ error: "Failed to logout" }, { status: 500 })
  }
}
