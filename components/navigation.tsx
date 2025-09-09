"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SearchSuggestions } from "@/components/search-suggestions"
import { useCart } from "@/contexts/cart-context"

interface NavigationProps {
  onSearch?: (query: string) => void
}

export function Navigation({ onSearch }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const { cart, toggleCart } = useCart()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden">
              <Image src="/ammar-logo.jpg" alt="AMMAR Logo" fill className="object-cover" />
            </div>
            <span className="font-bold text-xl text-foreground">AMMAR</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition-colors ${
                isActive("/") ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className={`transition-colors ${
                isActive("/shop") ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              Shop
            </Link>
            <Link
              href="/contact"
              className={`transition-colors ${
                isActive("/contact") ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-2 flex-1 max-w-md mx-8">
            {onSearch && <SearchSuggestions onSearch={onSearch} />}
          </div>

          {/* Cart and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="relative" onClick={toggleCart}>
              <ShoppingCart className="w-5 h-5" />
              {cart.itemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center p-0 text-xs bg-primary text-primary-foreground">
                  {cart.itemCount}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {onSearch && (
                <div className="w-full">
                  <SearchSuggestions onSearch={onSearch} />
                </div>
              )}
              <Link
                href="/"
                className={`py-2 transition-colors ${
                  isActive("/") ? "text-primary font-medium" : "text-foreground hover:text-primary"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/shop"
                className={`py-2 transition-colors ${
                  isActive("/shop") ? "text-primary font-medium" : "text-foreground hover:text-primary"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/contact"
                className={`py-2 transition-colors ${
                  isActive("/contact") ? "text-primary font-medium" : "text-foreground hover:text-primary"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
