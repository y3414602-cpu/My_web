"use client"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { Footer } from "@/components/footer"
import { useCart } from "@/contexts/cart-context"

export default function HomePage() {
  const { addItem } = useCart()

  const handleSearch = (query: string) => {
    // Implement search functionality
    console.log(`Searching for: ${query}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation onSearch={handleSearch} />
      <main>
        <HeroSection />
        <FeaturedProducts onAddToCart={addItem} />
      </main>
      <Footer />
    </div>
  )
}
