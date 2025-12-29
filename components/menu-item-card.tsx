"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import type { MenuItem } from "@/lib/types"

interface MenuItemCardProps {
  item: MenuItem
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { dispatch } = useCart()

  const handleAddToCart = () => {
    dispatch({ type: "ADD_ITEM", payload: item })
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex">
        <div className="relative w-24 h-24 flex-shrink-0">
          <Image src={item.image_url || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
        </div>
        <CardContent className="flex-1 p-4">
          <div className="flex justify-between items-start">
            <div className="flex-1 pr-4">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-balance">{item.name}</h3>
                {!item.available && <Badge variant="secondary">Unavailable</Badge>}
              </div>
              <p className="text-sm text-muted-foreground text-pretty mb-2">{item.description}</p>
              <p className="font-semibold text-primary">${item.price.toFixed(2)}</p>
            </div>
            <Button size="sm" onClick={handleAddToCart} disabled={!item.available} className="flex-shrink-0">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}
