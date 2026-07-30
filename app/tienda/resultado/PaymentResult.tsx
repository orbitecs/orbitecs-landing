"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Clock3, Download, Loader2, XCircle } from "lucide-react"
import { BrandLogo } from "@/app/components/BrandLogo"
import { useCart } from "../CartContext"

type PaymentState = {
  status: string
  emailStatus?: string
  products: { id: string; name: string; downloadUrl: string | null }[]
  error?: string
}

export default function PaymentResult({
  paymentId,
  checkoutToken,
}: {
  paymentId?: string
  checkoutToken?: string
}) {
  const [result, setResult] = useState<PaymentState | null>(null)
  const [error, setError] = useState("")
  const { clearCart } = useCart()
  const clearedRef = useRef(false)

  useEffect(() => {
    if (!paymentId || !checkoutToken) {
      setError("No encontramos el contexto seguro del pago.")
      return
    }

    let attempts = 0
    let timeout: ReturnType<typeof setTimeout>

    const check = async () => {
      try {
        const response = await fetch(
          `/api/payments/${encodeURIComponent(paymentId)}?checkout_token=${encodeURIComponent(checkoutToken)}`,
        )
        const data = (await response.json()) as PaymentState
        if (!response.ok) throw new Error(data.error)
        setResult(data)
        attempts += 1
        if ((data.status === "pending" || data.status === "in_process") && attempts < 6) {
          timeout = setTimeout(check, 3000)
        }
      } catch (checkError) {
        setError(
          checkError instanceof Error && checkError.message
            ? checkError.message
            : "No pudimos verificar el pago.",
        )
      }
    }

    check()
    return () => clearTimeout(timeout)
  }, [checkoutToken, paymentId])

  useEffect(() => {
    if (result?.status === "approved" && !clearedRef.current) {
      clearedRef.current = true
      clearCart()
    }
  }, [clearCart, result?.status])

  if (error) {
    return <ResultShell icon={<XCircle className="h-12 w-12 text-red-600" />} title="No pudimos verificar el pago" text={error} />
  }

  if (!result) {
    return <ResultShell icon={<Loader2 className="h-12 w-12 animate-spin text-brand" />} title="Verificando tu pago" text="Esto suele tardar solo unos segundos." />
  }

  if (result.status === "approved") {
    return (
      <ResultShell
        icon={<CheckCircle2 className="h-12 w-12 text-emerald-600" />}
        title="Pago aprobado"
        text={`${result.products.length === 1 ? "Tu toolkit está listo" : "Tus toolkits están listos"}. También enviamos los accesos al correo asociado al pago.`}
      >
        <div className="mt-7 divide-y divide-ink/10 border-y border-ink/15 text-left">
          {result.products.map((product) => (
            <div key={product.id} className="grid gap-3 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <p className="text-sm font-semibold">{product.name}</p>
              <a
                href={product.downloadUrl || "#"}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
              >
                <Download className="h-4 w-4" />
                Descargar
              </a>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-ink/60">
          Los enlaces son personales y vencen por seguridad. Si necesitas renovarlos,
          escribe a contacto@orbitecs.com.
        </p>
      </ResultShell>
    )
  }

  if (result.status === "pending" || result.status === "in_process") {
    return <ResultShell icon={<Clock3 className="h-12 w-12 text-amber-600" />} title="Pago en revisión" text="Mercado Pago todavía está procesando la operación. Puedes volver a esta página en unos minutos." />
  }

  return <ResultShell icon={<XCircle className="h-12 w-12 text-red-600" />} title="El pago no fue aprobado" text="No se realizó ningún cobro aprobado. Puedes volver al carrito e intentarlo nuevamente." />
}

function ResultShell({ icon, title, text, children }: { icon: React.ReactNode; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-ink/10 bg-white p-6 text-center shadow-sm sm:p-8">
      <Link
        href="/"
        aria-label="Orbitecs — Inicio"
        className="mx-auto mb-7 flex w-fit min-h-11 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <BrandLogo />
      </Link>
      <div className="flex justify-center">{icon}</div>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 text-ink/70">{text}</p>
      {children}
      <Link href="/tienda" className="mt-6 inline-block min-h-11 py-3 text-sm font-semibold underline underline-offset-4">
        Volver a la tienda
      </Link>
    </div>
  )
}
