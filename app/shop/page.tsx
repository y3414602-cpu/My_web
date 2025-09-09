"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { ProductGrid } from "@/components/product-grid"
import { AdvancedFilters } from "@/components/advanced-filters"
import { SearchSuggestions } from "@/components/search-suggestions"
import { Footer } from "@/components/footer"
import { products, type Product } from "@/lib/products"
import { useCart } from "@/contexts/cart-context"
import { filterProducts, defaultFilters, getAllSizes, getAllColors, type FilterOptions } from "@/lib/filters"

export default function ShopPage() {
  const { addItem } = useCart()
  const [filters, setFilters] = useState<FilterOptions>(defaultFilters)
  const [searchQuery, setSearchQuery] = useState("")

  const availableSizes = useMemo(() => getAllSizes(products), [])
  const availableColors = useMemo(() => getAllColors(products), [])

  const filteredProducts = useMemo(() => {
    return filterProducts(products, filters, searchQuery)
  }, [filters, searchQuery])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters)
  }

  const handleClearFilters = () => {
    setFilters(defaultFilters)
    setSearchQuery("")
  }

  const handleProductClick = (product: Product) => {
    // Navigate to product detail page (to be implemented)
    console.log(`Clicked on product: ${product.name}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation onSearch={handleSearch} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Enhanced Search */}
              <div className="space-y-3">
                <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Search</h3>
                <SearchSuggestions onSearch={handleSearch} />
              </div>

              {/* Advanced Filters */}
              <AdvancedFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                availableSizes={availableSizes}
                availableColors={availableColors}
                productCount={filteredProducts.length}
                onClearFilters={handleClearFilters}
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">Shop All Products</h1>
              {searchQuery && (
                <p className="text-muted-foreground">
                  Showing results for "{searchQuery}" ({filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "product" : "products"})
                </p>
              )}
            </div>

            <ProductGrid products={filteredProducts} onAddToCart={addItem} onProductClick={handleProductClick} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
