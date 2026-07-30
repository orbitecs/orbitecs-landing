"use client"

import Link from "next/link"
import { Check, ShoppingBag } from "lucide-react"
import { useCart } from "./CartContext"

export default function AddToCartButton({
  productId,
  compact = false,
}: {
  productId: string
  compact?: boolean
}) {
  const { addProduct, hasProduct, ready } = useCart()
  const added = ready && hasProduct(productId)

  if (added) {
    if (compact) {
      return (
        <Link
          href="/tienda/carrito"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-emerald-700 px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          En el carrito
        </Link>
      )
    }

    return (
      <div className="space-y-3">
        <div className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800">
          <Check className="h-4 w-4" aria-hidden="true" />
          Agregado al carrito
        </div>
        <Link
          href="/tienda/carrito"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Ver carrito y pagar
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => addProduct(productId)}
      disabled={!ready}
      className={`flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-600 disabled:cursor-wait disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
        compact ? "px-4" : "w-full px-5"
      }`}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      Agregar al carrito
    </button>
  )
}
