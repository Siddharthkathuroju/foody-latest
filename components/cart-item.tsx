"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import type { CartItem } from "@/lib/types"

interface CartItemProps {
  item: CartItem
}

export function CartItemComponent({ item }: CartItemProps) {
  const { dispatch } = useCart()

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch({ type: "REMOVE_ITEM", payload: item.id })
    } else {
      dispatch({ type: "UPDATE_QUANTITY", payload: { id: item.id, quantity: newQuantity } })
    }
  }

  const handleRemove = () => {
    dispatch({ type: "REMOVE_ITEM", payload: item.id })
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 flex-shrink-0">
            <Image
              src={item.menuItem.image || "/placeholder.svg"}
              alt={item.menuItem.name}
              fill
              className="object-cover rounded"
            />
          </div>

          <div className="flex-1">
            <h3 className="font-semibold text-balance">{item.menuItem.name}</h3>
            <p className="text-sm text-muted-foreground">${item.menuItem.price.toFixed(2)} each</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleUpdateQuantity(item.quantity - 1)}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-medium">{item.quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleUpdateQuantity(item.quantity + 1)}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="text-right">
            <p className="font-semibold">${(item.menuItem.price * item.quantity).toFixed(2)}</p>
            <Button variant="ghost" size="sm" onClick={handleRemove} className="text-destructive p-1">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
