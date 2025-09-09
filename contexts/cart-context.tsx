"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { CartItem, Cart } from "@/lib/cart"
import type { Product } from "@/lib/products"
import {
  calculateCartTotal,
  calculateItemCount,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "@/lib/cart"

interface CartState {
  items: CartItem[]
  isOpen: boolean
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product; selectedSize?: string; selectedColor?: string }
  | { type: "REMOVE_ITEM"; index: number }
  | { type: "UPDATE_QUANTITY"; index: number; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" }
  | { type: "LOAD_CART"; items: CartItem[] }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM":
      const newItems = addToCart(state.items, action.product, action.selectedSize, action.selectedColor)
      return { ...state, items: newItems }

    case "REMOVE_ITEM":
      return { ...state, items: removeFromCart(state.items, action.index) }

    case "UPDATE_QUANTITY":
      return { ...state, items: updateQuantity(state.items, action.index, action.quantity) }

    case "CLEAR_CART":
      return { ...state, items: clearCart() }

    case "TOGGLE_CART":
      return { ...state, isOpen: !state.isOpen }

    case "OPEN_CART":
      return { ...state, isOpen: true }

    case "CLOSE_CART":
      return { ...state, isOpen: false }

    case "LOAD_CART":
      return { ...state, items: action.items }

    default:
      return state
  }
}

interface CartContextType {
  cart: Cart
  isOpen: boolean
  addItem: (product: Product, selectedSize?: string, selectedColor?: string) => void
  removeItem: (index: number) => void
  updateItemQuantity: (index: number, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
  })

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      try {
        const items = JSON.parse(savedCart)
        dispatch({ type: "LOAD_CART", items })
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error)
      }
    }
  }, [])

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items))
  }, [state.items])

  const cart: Cart = {
    items: state.items,
    total: calculateCartTotal(state.items),
    itemCount: calculateItemCount(state.items),
  }

  const contextValue: CartContextType = {
    cart,
    isOpen: state.isOpen,
    addItem: (product, selectedSize, selectedColor) =>
      dispatch({ type: "ADD_ITEM", product, selectedSize, selectedColor }),
    removeItem: (index) => dispatch({ type: "REMOVE_ITEM", index }),
    updateItemQuantity: (index, quantity) => dispatch({ type: "UPDATE_QUANTITY", index, quantity }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
    toggleCart: () => dispatch({ type: "TOGGLE_CART" }),
    openCart: () => dispatch({ type: "OPEN_CART" }),
    closeCart: () => dispatch({ type: "CLOSE_CART" }),
  }

  return <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
