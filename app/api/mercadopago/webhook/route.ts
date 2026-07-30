import { createHmac, timingSafeEqual } from "crypto"
import { NextResponse } from "next/server"
import { MercadoPagoPayment, mercadoPagoRequest } from "@/lib/mercadopago"
import { fulfillApprovedPayment } from "@/lib/payment-fulfillment"
import {
  PaymentValidationError,
  validatePaymentIntegrity,
} from "@/lib/payment-validation"

function validSignature(request: Request, dataId: string) {
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET
  const signature = request.headers.get("x-signature")
  const requestId = request.headers.get("x-request-id")
  if (!secret || !signature || !requestId) return false

  const parts = Object.fromEntries(
    signature.split(",").map((part) => {
      const [key, ...value] = part.trim().split("=")
      return [key, value.join("=")]
    }),
  )
  if (!parts.ts || !parts.v1) return false

  const manifest = `id:${dataId};request-id:${requestId};ts:${parts.ts};`
  const expected = createHmac("sha256", secret).update(manifest).digest("hex")
  const supplied = parts.v1.toLowerCase()

  return (
    expected.length === supplied.length &&
    timingSafeEqual(Buffer.from(expected), Buffer.from(supplied))
  )
}

export async function POST(request: Request) {
  const url = new URL(request.url)
  const body = (await request.json().catch(() => ({}))) as {
    type?: string
    data?: { id?: string | number }
  }
  const dataId = String(url.searchParams.get("data.id") || body.data?.id || "")

  const notificationType = url.searchParams.get("type") || body.type
  if (notificationType !== "payment" || !dataId) {
    return NextResponse.json({ received: true })
  }

  if (!validSignature(request, dataId)) {
    return NextResponse.json({ error: "Firma no válida" }, { status: 401 })
  }

  try {
    const payment = await mercadoPagoRequest<MercadoPagoPayment>(`/v1/payments/${dataId}`)
    validatePaymentIntegrity(payment)
    if (payment.status === "approved") {
      await fulfillApprovedPayment(payment, { throwOnEmailFailure: true })
    }
    return NextResponse.json({ received: true })
  } catch (error) {
    if (error instanceof PaymentValidationError) {
      console.warn("Webhook ignored due to invalid payment", dataId, error.code)
      return NextResponse.json({ received: true })
    }
    console.error("Webhook processing failed", dataId)
    // Mercado Pago reintentará la notificación ante una respuesta 5xx.
    return NextResponse.json({ error: "No se pudo procesar el pago" }, { status: 502 })
  }
}
