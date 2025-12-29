import { NextResponse } from "next/server"
import { createOrder } from "@/lib/database"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // body should match createOrder's expected shape
    const orderId = await createOrder(body)

    if (!orderId) {
      return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
    }

    return NextResponse.json({ orderId })
  } catch (err) {
    console.error("/api/orders error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
