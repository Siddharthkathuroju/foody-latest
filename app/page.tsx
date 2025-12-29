import { Header } from "@/components/header"
import { RestaurantCard } from "@/components/restaurant-card"
import { CategoryFilter } from "@/components/category-filter"
import { getRestaurants } from "@/lib/database"

export default async function HomePage({
  searchParams,
}: {
  searchParams?: { category?: string }
}) {
  const restaurants = await getRestaurants()
  const selectedCategory = searchParams?.category || "All"

  const filteredRestaurants =
    selectedCategory === "All"
      ? restaurants
      : restaurants.filter((restaurant) => restaurant.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12 mb-8">
          <h1 className="text-4xl font-bold text-balance mb-4">Delicious food, delivered fast</h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Order from your favorite restaurants and get fresh, hot meals delivered right to your door
          </p>
        </section>

        {/* Category Filter */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Browse by Category</h2>
          <CategoryFilter selectedCategory={selectedCategory} />
        </section>

        {/* Restaurant Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">
              {selectedCategory === "All" ? "All Restaurants" : `${selectedCategory} Restaurants`}
            </h2>
            <p className="text-muted-foreground">
              {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {filteredRestaurants.length === 0 ? (
            <div className="rounded-md border p-6 text-center text-muted-foreground">
              No restaurants available yet. Please try again later.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
