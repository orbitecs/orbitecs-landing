"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

const STORAGE_KEY = "orbitecs-cart-v1"

type CartContextValue = {
  productIds: string[]
  ready: boolean
  addProduct: (productId: string) => void
  removeProduct: (productId: string) => void
  clearCart: () => void
  hasProduct: (productId: string) => boolean
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [productIds, setProductIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]")
      if (Array.isArray(stored)) {
        setProductIds(stored.filter((value): value is string => typeof value === "string"))
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY)
    } finally {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(productIds))
  }, [productIds, ready])

  const value = useMemo<CartContextValue>(
    () => ({
      productIds,
      ready,
      addProduct: (productId) =>
        setProductIds((current) => current.includes(productId) ? current : [...current, productId]),
      removeProduct: (productId) =>
        setProductIds((current) => current.filter((id) => id !== productId)),
      clearCart: () => setProductIds([]),
      hasProduct: (productId) => productIds.includes(productId),
    }),
    [productIds, ready],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart debe utilizarse dentro de CartProvider")
  return context
}
