import Link from "next/link"
import { Button } from "@/components/ui/button"

const categories = ["All", "Italian", "American", "Japanese", "Mexican", "Indian", "Chinese"]

interface CategoryFilterProps {
  selectedCategory: string
}

export function CategoryFilter({ selectedCategory }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <Link key={category} href={category === "All" ? "/" : `/?category=${category}`}>
          <Button
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            className="whitespace-nowrap"
          >
            {category}
          </Button>
        </Link>
      ))}
    </div>
  )
}
