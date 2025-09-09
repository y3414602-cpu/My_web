"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { categories } from "@/lib/products"

interface ProductFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  productCount: number
}

export function ProductFilters({ selectedCategory, onCategoryChange, productCount }: ProductFiltersProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Shop All Products</h2>
        <Badge variant="secondary" className="text-sm">
          {productCount} {productCount === 1 ? "product" : "products"}
        </Badge>
      </div>

      {/* Category Filters */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(category)}
              className={selectedCategory === category ? "bg-primary text-primary-foreground" : "bg-transparent"}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
