export interface Restaurant {
  id: string
  name: string
  description: string | null
  image_url: string | null
  rating: number
  delivery_time: string | null
  delivery_fee: number
  category: string
  created_at?: string
}

export interface MenuItem {
  id: string
  restaurant_id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  available: boolean
  created_at?: string
}

export interface CartItem {
  id: string
  menuItem: MenuItem
  quantity: number
}

export interface Order {
  id: string
  user_id: string
  restaurant_id: string
  status: "pending" | "confirmed" | "preparing" | "out_for_delivery" | "delivered"
  total_amount: number
  delivery_address: string
  delivery_fee: number
  payment_method: string
  created_at?: string
}

export interface OrderItem {
  id: string
  order_id: string
  menu_item_id: string
  quantity: number
  price: number
  created_at?: string
}

export interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  address: string | null
  created_at?: string
}

export interface User {
  id: string
  email: string
  profile?: Profile
}
