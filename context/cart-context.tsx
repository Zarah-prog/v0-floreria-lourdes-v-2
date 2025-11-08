"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface CartItem {
  id: number
  name: string
  price: string
  quantity: number
  image: string
}

interface CartContextType {
  items: CartItem[]
  addItem: (product: { id: number; name: string; price: string | number; image: string }) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((product: { id: number; name: string; price: string | number; image: string }) => {
    console.log("[v0] addItem called with product:", product)

    setItems((prevItems) => {
      const normalizedPrice = typeof product.price === "number" ? product.price.toString() : product.price
      console.log("[v0] Normalized price:", normalizedPrice, "from:", product.price)

      const existingItem = prevItems.find((item) => item.id === product.id)
      if (existingItem) {
        console.log("[v0] Item exists, incrementing quantity")
        return prevItems.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }

      const newItem = { ...product, price: normalizedPrice, quantity: 1 }
      console.log("[v0] Adding new item to cart:", newItem)
      return [...prevItems, newItem]
    })
  }, [])

  const removeItem = useCallback((productId: number) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== productId))
  }, [])

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId)
        return
      }
      setItems((prevItems) => prevItems.map((item) => (item.id === productId ? { ...item, quantity } : item)))
    },
    [removeItem],
  )

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const total = items.reduce((sum, item) => {
    const priceStr = typeof item.price === "string" ? item.price : item.price.toString()
    const cleanPrice = priceStr.replace(/[^\d.]/g, "")
    const price = Number.parseFloat(cleanPrice) || 0
    return sum + price * item.quantity
  }, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        total,
        itemCount: items.length,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart debe ser usado dentro de CartProvider")
  }
  return context
}
