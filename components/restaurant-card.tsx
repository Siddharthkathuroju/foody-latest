import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, DollarSign } from "lucide-react"
import type { Restaurant } from "@/lib/types"

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <Card className="group overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.02]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={restaurant.image_url || "/placeholder.svg"}
            alt={restaurant.name}
            fill
            className="object-cover transition-transform duration-200 group-hover:scale-105"
          />
          <Badge className="absolute top-3 left-3 bg-background/90 text-foreground">{restaurant.category}</Badge>
        </div>
        <CardContent className="p-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg text-balance">{restaurant.name}</h3>
            <p className="text-sm text-muted-foreground text-pretty">{restaurant.description}</p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-medium">{restaurant.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{restaurant.delivery_time}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm font-medium">
                <DollarSign className="h-4 w-4" />
                <span>{restaurant.delivery_fee.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
