"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, X, Star } from "lucide-react"
import { categories } from "@/lib/products"
import type { FilterOptions } from "@/lib/filters"
import { priceRanges, sortOptions } from "@/lib/filters"

interface AdvancedFiltersProps {
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
  availableSizes: string[]
  availableColors: string[]
  productCount: number
  onClearFilters: () => void
}

export function AdvancedFilters({
  filters,
  onFiltersChange,
  availableSizes,
  availableColors,
  productCount,
  onClearFilters,
}: AdvancedFiltersProps) {
  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    size: false,
    color: false,
    rating: false,
  })

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const updateFilters = (updates: Partial<FilterOptions>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const handleSizeToggle = (size: string) => {
    const newSizes = filters.sizes.includes(size) ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size]
    updateFilters({ sizes: newSizes })
  }

  const handleColorToggle = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter((c) => c !== color)
      : [...filters.colors, color]
    updateFilters({ colors: newColors })
  }

  const hasActiveFilters =
    filters.category !== "All" ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== 500 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.rating > 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Filters</h2>
          <Badge variant="secondary" className="mt-1">
            {productCount} {productCount === 1 ? "product" : "products"}
          </Badge>
        </div>
        {hasActiveFilters && (
          <Button variant="outline" size="sm" onClick={onClearFilters} className="bg-transparent">
            <X className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      {/* Sort */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Sort By</Label>
        <Select
          value={filters.sortBy}
          onValueChange={(value) => updateFilters({ sortBy: value as FilterOptions["sortBy"] })}
        >
          <SelectTrigger className="bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Category Filter */}
      <Collapsible open={openSections.category} onOpenChange={() => toggleSection("category")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <Label className="text-sm font-semibold">Category</Label>
          <ChevronDown className={`w-4 h-4 transition-transform ${openSections.category ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 pt-2">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filters.category === category ? "default" : "outline"}
                size="sm"
                onClick={() => updateFilters({ category })}
                className={filters.category === category ? "bg-primary text-primary-foreground" : "bg-transparent"}
              >
                {category}
              </Button>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Price Range Filter */}
      <Collapsible open={openSections.price} onOpenChange={() => toggleSection("price")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <Label className="text-sm font-semibold">Price Range</Label>
          <ChevronDown className={`w-4 h-4 transition-transform ${openSections.price ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <div className="px-2">
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => updateFilters({ priceRange: value as [number, number] })}
              max={500}
              min={0}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {priceRanges.map((range) => (
              <Button
                key={range.label}
                variant="ghost"
                size="sm"
                onClick={() => updateFilters({ priceRange: range.value })}
                className="justify-start h-8 bg-transparent"
              >
                {range.label}
              </Button>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Size Filter */}
      <Collapsible open={openSections.size} onOpenChange={() => toggleSection("size")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <Label className="text-sm font-semibold">Size</Label>
          <ChevronDown className={`w-4 h-4 transition-transform ${openSections.size ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 pt-2">
          <div className="grid grid-cols-3 gap-2">
            {availableSizes.map((size) => (
              <div key={size} className="flex items-center space-x-2">
                <Checkbox
                  id={`size-${size}`}
                  checked={filters.sizes.includes(size)}
                  onCheckedChange={() => handleSizeToggle(size)}
                />
                <Label htmlFor={`size-${size}`} className="text-sm">
                  {size}
                </Label>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Color Filter */}
      <Collapsible open={openSections.color} onOpenChange={() => toggleSection("color")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <Label className="text-sm font-semibold">Color</Label>
          <ChevronDown className={`w-4 h-4 transition-transform ${openSections.color ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 pt-2">
          <div className="grid grid-cols-2 gap-2">
            {availableColors.map((color) => (
              <div key={color} className="flex items-center space-x-2">
                <Checkbox
                  id={`color-${color}`}
                  checked={filters.colors.includes(color)}
                  onCheckedChange={() => handleColorToggle(color)}
                />
                <Label htmlFor={`color-${color}`} className="text-sm">
                  {color}
                </Label>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Rating Filter */}
      <Collapsible open={openSections.rating} onOpenChange={() => toggleSection("rating")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <Label className="text-sm font-semibold">Minimum Rating</Label>
          <ChevronDown className={`w-4 h-4 transition-transform ${openSections.rating ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 pt-2">
          {[4, 3, 2, 1].map((rating) => (
            <Button
              key={rating}
              variant="ghost"
              size="sm"
              onClick={() => updateFilters({ rating })}
              className={`justify-start h-8 w-full bg-transparent ${filters.rating === rating ? "bg-muted" : ""}`}
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                  />
                ))}
                <span className="ml-2 text-sm">& up</span>
              </div>
            </Button>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
