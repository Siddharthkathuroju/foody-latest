import { NextResponse } from "next/server"
import { updateUserProfile } from "@/lib/database"

export async function PUT(req: Request) {
  try {
    const body = await req.json()
    const allowed = { full_name: body.full_name, phone: body.phone, address: body.address }

    const success = await updateUserProfile(allowed)

    if (!success) {
      return NextResponse.json({ error: "Failed to update profile" }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("/api/profile error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
