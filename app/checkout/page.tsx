"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { CheckoutForm } from "@/components/checkout-form"
import { OrderSummary } from "@/components/order-summary"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShoppingBag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { calculateOrderTotals, generateOrderId, type CustomerInfo } from "@/lib/order"

export default function CheckoutPage() {
  const { cart, clearCart } = useCart()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const orderTotals = calculateOrderTotals(cart.items)

  // Redirect if cart is empty
  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-6">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground" />
            <div>
              <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
              <p className="text-muted-foreground">Add some products to proceed to checkout</p>
            </div>
            <Button asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleOrderSubmit = async (customerInfo: CustomerInfo) => {
    setIsLoading(true)
    try {
      const orderId = generateOrderId()

      const formspreeData = {
        orderId,
        customerName: customerInfo.name,
        customerEmail: customerInfo.email,
        customerPhone: customerInfo.phone,
        shippingAddress: `${customerInfo.address.street}, ${customerInfo.address.city}, ${customerInfo.address.state} ${customerInfo.address.zipCode}, ${customerInfo.address.country}`,
        orderItems: cart.items
          .map(
            (item) =>
              `${item.product.name} (${item.selectedSize ? `Size: ${item.selectedSize}, ` : ""}${item.selectedColor ? `Color: ${item.selectedColor}, ` : ""}Qty: ${item.quantity}) - $${(item.product.price * item.quantity).toFixed(2)}`,
          )
          .join("\n"),
        subtotal: `$${orderTotals.subtotal.toFixed(2)}`,
        tax: `$${orderTotals.tax.toFixed(2)}`,
        shipping: `$${orderTotals.shipping.toFixed(2)}`,
        total: `$${orderTotals.total.toFixed(2)}`,
        orderDate: new Date().toLocaleString(),
      }

      const response = await fetch("https://formspree.io/f/xandvnve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formspreeData),
      })

      if (!response.ok) {
        throw new Error("Failed to process order")
      }

      alert("✅ Order submitted! You will receive a confirmation email.")
      clearCart()
      router.push(`/order-confirmation?orderId=${orderId}`)
    } catch (error) {
      console.error("Order submission error:", error)
      alert("❌ There was a problem submitting your order. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4 bg-transparent">
            <Link href="/shop">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shop
            </Link>
          </Button>
          <h1 className="text-3xl font-bold">Checkout</h1>
          <p className="text-muted-foreground mt-2">Complete your order information below</p>
        </div>

        {/* Checkout Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <CheckoutForm onSubmit={handleOrderSubmit} isLoading={isLoading} />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary items={cart.items} {...orderTotals} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
