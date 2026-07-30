"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart } from "./CartContext"

export default function CartLink() {
  const { productIds, ready } = useCart()
  const count = ready ? productIds.length : 0

  return (
    <Link
      href="/tienda/carrito"
      className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold text-ink/70 hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      aria-label={`Carrito, ${count} ${count === 1 ? "producto" : "productos"}`}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      <span>Carrito</span>
      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-xs text-white">
        {count}
      </span>
    </Link>
  )
}
