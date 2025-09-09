import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/contexts/cart-context"
import { CartSidebar } from "@/components/cart-sidebar"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "StyleHub - Modern Clothing Store",
  description: "Discover your perfect style with our curated collection of modern clothing",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <CartProvider>
            {children}
            <CartSidebar />
          </CartProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
