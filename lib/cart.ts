import type { Product } from "./products"

export interface CartItem {
  product: Product
  quantity: number
  selectedSize?: string
  selectedColor?: string
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0)
}

export function calculateItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0)
}

export function addToCart(
  items: CartItem[],
  product: Product,
  selectedSize?: string,
  selectedColor?: string,
): CartItem[] {
  const existingItemIndex = items.findIndex(
    (item) =>
      item.product.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor,
  )

  if (existingItemIndex > -1) {
    const newItems = [...items]
    newItems[existingItemIndex].quantity += 1
    return newItems
  }

  return [
    ...items,
    {
      product,
      quantity: 1,
      selectedSize: selectedSize || product.sizes[0],
      selectedColor: selectedColor || product.colors[0],
    },
  ]
}

export function removeFromCart(items: CartItem[], itemIndex: number): CartItem[] {
  return items.filter((_, index) => index !== itemIndex)
}

export function updateQuantity(items: CartItem[], itemIndex: number, quantity: number): CartItem[] {
  if (quantity <= 0) {
    return removeFromCart(items, itemIndex)
  }

  const newItems = [...items]
  newItems[itemIndex].quantity = quantity
  return newItems
}

export function clearCart(): CartItem[] {
  return []
}
