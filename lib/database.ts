import { createClient } from "@/lib/supabase/server"
import type { Restaurant, MenuItem, Order, Profile } from "./types"

export async function getRestaurants(): Promise<Restaurant[]> {
  const supabase = await createClient()

  console.log("[v0] Fetching restaurants from database...")
  try {
    const { data, error } = await supabase.from("restaurants").select("*").order("name", { ascending: true })

    if (error) {
      console.error("[v0] Supabase error fetching restaurants:", error?.message || error)
      return []
    }

    console.log("[v0] Successfully fetched restaurants:", data?.length || 0)
    return data || []
  } catch (err) {
    // If PostgREST returns a plain-text error (e.g. "Invalid request ..."),
    // supabase-js may throw a SyntaxError when parsing JSON. Fail gracefully.
    console.error(
      "[v0] Exception fetching restaurants (non-JSON response likely).",
      err instanceof Error ? err.message : err,
    )
    console.log("[v0] Env presence:", {
      has_SUPABASE_URL: !!process.env.SUPABASE_URL,
      has_NEXT_PUBLIC_SUPABASE_URL: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
      has_SUPABASE_ANON_KEY: !!process.env.SUPABASE_ANON_KEY,
      has_NEXT_PUBLIC_SUPABASE_ANON_KEY: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    })
    return []
  }
}

export async function getRestaurantById(id: string): Promise<Restaurant | null> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("restaurants").select("*").eq("id", id).single()

  if (error) {
    console.error("Error fetching restaurant:", error)
    return null
  }

  return data
}

export async function getMenuItemsByRestaurant(restaurantId: string): Promise<MenuItem[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .eq("available", true)
    .order("category", { ascending: true })

  if (error) {
    console.error("Error fetching menu items:", error)
    return []
  }

  return data || []
}

export async function createOrder(orderData: {
  restaurant_id: string
  total_amount: number
  delivery_address: string
  delivery_fee: number
  payment_method: string
  items: { menu_item_id: string; quantity: number; price: number }[]
}): Promise<string | null> {
  const supabase = await createClient()

  // Get current user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()
  if (userError || !user) {
    console.error("User not authenticated:", userError)
    return null
  }

  // Create order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      restaurant_id: orderData.restaurant_id,
      total_amount: orderData.total_amount,
      delivery_address: orderData.delivery_address,
      delivery_fee: orderData.delivery_fee,
      payment_method: orderData.payment_method,
      status: "pending",
    })
    .select()
    .single()

  if (orderError || !order) {
    console.error("Error creating order:", orderError)
    return null
  }

  // Create order items
  const orderItems = orderData.items.map((item) => ({
    order_id: order.id,
    menu_item_id: item.menu_item_id,
    quantity: item.quantity,
    price: item.price,
  }))

  const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

  if (itemsError) {
    console.error("Error creating order items:", itemsError)
    return null
  }

  return order.id
}

export async function getUserOrders(): Promise<Order[]> {
  const supabase = await createClient()

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()
  if (userError || !user) {
    return []
  }

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching orders:", error)
    return []
  }

  return data || []
}

export async function getUserProfile(): Promise<Profile | null> {
  const supabase = await createClient()

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()
  if (userError || !user) {
    return null
  }

  // Use maybeSingle so we don't throw when the profile row doesn't exist.
  const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()

  if (error) {
    console.error("Error fetching profile:", error)
    return null
  }

  return data || null
}

export async function updateUserProfile(profile: Partial<Profile>): Promise<boolean> {
  const supabase = await createClient()

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()
  if (userError || !user) {
    return false
  }

  // Attempt upsert. If schema is missing optional columns (e.g., address),
  // retry with a reduced payload to avoid PGRST204 errors.
  const payload: any = { id: user.id, ...profile }

  let { error } = await supabase.from("profiles").upsert(payload)

  if (error) {
    console.error("Error updating profile (first attempt):", error)

    // Handle missing column errors by retrying with only common columns.
    // This is defensive — ideally the DB schema matches the app's expectations.
    if (error?.code === "PGRST204" || (error?.message && error.message.includes("Could not find the"))) {
      const allowedKeys = ["full_name", "phone"]
      const reduced: any = { id: user.id }
      for (const k of allowedKeys) {
        if ((profile as any)[k] !== undefined) reduced[k] = (profile as any)[k]
      }

      const { error: retryError } = await supabase.from("profiles").upsert(reduced)
      if (retryError) {
        console.error("Error updating profile (retry):", retryError)
        return false
      }

      return true
    }

    return false
  }

  return true
}
