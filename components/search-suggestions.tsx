"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Search } from "lucide-react"
import { products } from "@/lib/products"

interface SearchSuggestionsProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export function SearchSuggestions({ onSearch, placeholder = "Search products..." }: SearchSuggestionsProps) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (value.length > 1) {
      const query = value.toLowerCase()
      const productSuggestions = products
        .filter(
          (product) => product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query),
        )
        .slice(0, 5)
        .map((product) => product.name)

      const categorySuggestions = Array.from(
        new Set(
          products
            .filter((product) => product.category.toLowerCase().includes(query))
            .map((product) => product.category),
        ),
      ).slice(0, 3)

      setSuggestions([...new Set([...productSuggestions, ...categorySuggestions])])
      setOpen(true)
    } else {
      setSuggestions([])
      setOpen(false)
    }
  }, [value])

  const handleSelect = (selectedValue: string) => {
    setValue(selectedValue)
    onSearch(selectedValue)
    setOpen(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(value)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <form onSubmit={handleSubmit} className="relative flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder={placeholder}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-md focus:bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </form>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandList>
            {suggestions.length > 0 ? (
              <CommandGroup>
                {suggestions.map((suggestion) => (
                  <CommandItem
                    key={suggestion}
                    value={suggestion}
                    onSelect={() => handleSelect(suggestion)}
                    className="cursor-pointer"
                  >
                    <Search className="w-4 h-4 mr-2 text-muted-foreground" />
                    {suggestion}
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : (
              <CommandEmpty>No suggestions found.</CommandEmpty>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
