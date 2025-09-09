import type { Product } from "./products"

export interface FilterOptions {
  category: string
  priceRange: [number, number]
  sizes: string[]
  colors: string[]
  rating: number
  sortBy: "name" | "price-low" | "price-high" | "rating" | "newest"
}

export const defaultFilters: FilterOptions = {
  category: "All",
  priceRange: [0, 500],
  sizes: [],
  colors: [],
  rating: 0,
  sortBy: "name",
}

export const priceRanges = [
  { label: "All Prices", value: [0, 500] as [number, number] },
  { label: "Under $50", value: [0, 50] as [number, number] },
  { label: "$50 - $100", value: [50, 100] as [number, number] },
  { label: "$100 - $200", value: [100, 200] as [number, number] },
  { label: "Over $200", value: [200, 500] as [number, number] },
]

export const sortOptions = [
  { label: "Name A-Z", value: "name" as const },
  { label: "Price: Low to High", value: "price-low" as const },
  { label: "Price: High to Low", value: "price-high" as const },
  { label: "Highest Rated", value: "rating" as const },
  { label: "Newest First", value: "newest" as const },
]

export function filterProducts(products: Product[], filters: FilterOptions, searchQuery?: string): Product[] {
  let filtered = [...products]

  // Search query filter
  if (searchQuery && searchQuery.trim()) {
    const query = searchQuery.toLowerCase()
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query),
    )
  }

  // Category filter
  if (filters.category !== "All") {
    filtered = filtered.filter((product) => product.category === filters.category)
  }

  // Price range filter
  filtered = filtered.filter(
    (product) => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1],
  )

  // Size filter
  if (filters.sizes.length > 0) {
    filtered = filtered.filter((product) => filters.sizes.some((size) => product.sizes.includes(size)))
  }

  // Color filter
  if (filters.colors.length > 0) {
    filtered = filtered.filter((product) => filters.colors.some((color) => product.colors.includes(color)))
  }

  // Rating filter
  if (filters.rating > 0) {
    filtered = filtered.filter((product) => product.rating >= filters.rating)
  }

  // Sort products
  filtered.sort((a, b) => {
    switch (filters.sortBy) {
      case "name":
        return a.name.localeCompare(b.name)
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      default:
        return 0
    }
  })

  return filtered
}

export function getAllSizes(products: Product[]): string[] {
  const sizes = new Set<string>()
  products.forEach((product) => {
    product.sizes.forEach((size) => sizes.add(size))
  })
  return Array.from(sizes).sort()
}

export function getAllColors(products: Product[]): string[] {
  const colors = new Set<string>()
  products.forEach((product) => {
    product.colors.forEach((color) => colors.add(color))
  })
  return Array.from(colors).sort()
}
