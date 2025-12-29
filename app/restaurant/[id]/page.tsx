import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { MenuItemCard } from "@/components/menu-item-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Star, Clock, DollarSign } from "lucide-react"
import { getRestaurantById, getMenuItemsByRestaurant } from "@/lib/database"

export default async function RestaurantPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ category?: string }>
}) {
  const { id } = await params
  const { category } = await searchParams
  const selectedCategory = category || "All"

  const restaurant = await getRestaurantById(id)
  const restaurantMenuItems = await getMenuItemsByRestaurant(id)

  if (!restaurant) {
    notFound()
  }

  // Get unique categories from menu items
  const categories = ["All", ...new Set(restaurantMenuItems.map((item) => item.category).filter(Boolean))]

  const filteredMenuItems =
    selectedCategory === "All"
      ? restaurantMenuItems
      : restaurantMenuItems.filter((item) => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Restaurants
          </Button>
        </Link>

        {/* Restaurant Header */}
        <div className="mb-8">
          <div className="relative aspect-[3/1] w-full mb-6 rounded-lg overflow-hidden">
            <Image
              src={restaurant.image_url || "/placeholder.svg"}
              alt={restaurant.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-balance mb-2">{restaurant.name}</h1>
                <p className="text-lg text-muted-foreground text-pretty">{restaurant.description}</p>
              </div>
              <Badge variant="secondary">{restaurant.category}</Badge>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-medium">{restaurant.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{restaurant.delivery_time}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <DollarSign className="h-4 w-4" />
                <span>${restaurant.delivery_fee.toFixed(2)} delivery fee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Menu</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <Link key={cat} href={`/restaurant/${id}${cat !== "All" ? `?category=${cat}` : ""}`}>
                <Button
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  {cat}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          {filteredMenuItems.length > 0 ? (
            filteredMenuItems.map((item) => <MenuItemCard key={item.id} item={item} />)
          ) : (
            <p className="text-center text-muted-foreground py-8">No items found in this category.</p>
          )}
        </div>
      </main>
    </div>
  )
}
