"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Loader2, LockKeyhole, ShoppingBag, Trash2 } from "lucide-react"
import { BrandLogo } from "@/app/components/BrandLogo"
import { formatCLP, storeProducts } from "@/lib/store-products"
import { useCart } from "../CartContext"

export default function CartContents() {
  const { productIds, ready, removeProduct } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const checkoutInProgress = useRef(false)
  const products = storeProducts.filter((product) => productIds.includes(product.id))
  const total = products.reduce((sum, product) => sum + product.price, 0)

  async function startCheckout() {
    if (!products.length || checkoutInProgress.current) return
    checkoutInProgress.current = true
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productIds: products.map((product) => product.id) }),
      })
      const data = (await response.json().catch(() => ({}))) as {
        checkoutUrl?: string
        error?: string
      }
      if (!response.ok || !data.checkoutUrl) {
        throw new Error(data.error || "No pudimos preparar el pago.")
      }
      window.location.assign(data.checkoutUrl)
    } catch {
      setError(
        "No pudimos conectarnos con Mercado Pago. Tu carrito sigue guardado; intenta nuevamente.",
      )
      checkoutInProgress.current = false
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-ink">
      <header className="border-b border-ink/10 bg-white">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link
            href="/"
            aria-label="Orbitecs — Inicio"
            className="flex min-h-11 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <BrandLogo priority />
          </Link>
          <Link href="/tienda" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink/70 hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Seguir eligiendo
          </Link>
        </div>
      </header>

      <section className="border-b border-ink/10 bg-white">
        <div className="container px-4 py-12 md:px-6 md:py-16">
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Tu carrito de toolkits
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-ink/70">
            Combina los kits que necesites y realiza un solo pago seguro en Mercado Pago.
          </p>
        </div>
      </section>

      <section className="container px-4 py-12 md:px-6 md:py-16">
        {!ready ? (
          <div className="flex min-h-64 items-center justify-center" role="status">
            <Loader2 className="h-7 w-7 animate-spin text-brand" aria-hidden="true" />
            <span className="sr-only">Cargando carrito</span>
          </div>
        ) : products.length === 0 ? (
          <div className="mx-auto max-w-xl border-y border-ink/15 py-14 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-ink/35" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-semibold">Tu carrito está vacío</h2>
            <p className="mt-3 leading-7 text-ink/65">
              Explora los toolkits y agrega uno o varios antes de continuar al pago.
            </p>
            <Link
              href="/tienda"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Explorar toolkits
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
            <div className="divide-y divide-ink/10 border-y border-ink/15">
              {products.map((product) => (
                <article key={product.id} className="grid gap-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand">
                      {product.category}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em]">
                      <Link href={`/tienda/${product.id}`} className="hover:text-brand">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm text-ink/65">
                      {product.documentCount} · {product.formats}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <p className="font-semibold">{formatCLP(product.price)}</p>
                    <button
                      type="button"
                      onClick={() => removeProduct(product.id)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm text-ink/60 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                      aria-label={`Quitar ${product.name} del carrito`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Quitar
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="bg-white p-6 shadow-[0_22px_55px_-30px_rgba(26,26,46,.35)] lg:sticky lg:top-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-ink/60">
                    {products.length} {products.length === 1 ? "toolkit" : "toolkits"}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold">Total</h2>
                </div>
                <p className="text-3xl font-semibold tracking-[-0.03em]">{formatCLP(total)}</p>
              </div>

              <ul className="my-6 space-y-3 border-y border-ink/10 py-5 text-sm text-ink/70">
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> Un solo pago por todos los productos.</li>
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> Una descarga validada para cada toolkit.</li>
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> Licencia interna para la organización compradora.</li>
              </ul>

              {error && (
                <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-800" role="alert">
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={startCheckout}
                disabled={loading}
                aria-describedby="mercado-pago-security"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span role="status">Preparando pago seguro…</span>
                  </>
                ) : (
                  <>
                    Continuar a Mercado Pago · {formatCLP(total)}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <div
                id="mercado-pago-security"
                className="mt-4 rounded-xl bg-[#eef8ff] p-4 text-[#183b56]"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#009ee3] text-white">
                    <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-semibold">Pago seguro con Mercado Pago</p>
                </div>
                <div className="mt-3 space-y-1.5 text-xs leading-5 text-[#31566f]">
                  <p>
                    Serás redirigido a Mercado Pago para completar tu compra de forma segura.
                  </p>
                  <p>
                    Orbitecs no recibe ni almacena los datos de tu tarjeta.
                  </p>
                </div>
                <p className="mt-3 text-xs leading-5 text-[#31566f]">
                  <Link
                    href="/privacidad"
                    className="font-semibold underline decoration-[#009ee3] underline-offset-2 hover:text-[#006f9f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009ee3]"
                  >
                    Privacidad y seguridad
                  </Link>
                  <span aria-hidden="true"> · </span>
                  <Link
                    href="/terminos"
                    className="font-semibold underline decoration-[#009ee3] underline-offset-2 hover:text-[#006f9f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009ee3]"
                  >
                    Términos y condiciones
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  )
}
