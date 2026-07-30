import { NextResponse } from "next/server"
import { MercadoPagoPayment, mercadoPagoRequest } from "@/lib/mercadopago"
import { verifyCheckoutToken } from "@/lib/download-token"
import { deliveryLinks } from "@/lib/delivery-email"
import { fulfillApprovedPayment } from "@/lib/payment-fulfillment"
import {
  PaymentValidationError,
  validatePaymentIntegrity,
} from "@/lib/payment-validation"

export async function GET(
  request: Request,
  { params }: { params: { paymentId: string } },
) {
  if (!/^\d+$/.test(params.paymentId)) {
    return NextResponse.json({ error: "Pago no válido" }, { status: 400 })
  }

  try {
    const checkoutToken = new URL(request.url).searchParams.get("checkout_token")
    if (!checkoutToken) {
      return NextResponse.json({ error: "Falta el contexto seguro del pago" }, { status: 403 })
    }
    const checkoutContext = verifyCheckoutToken(checkoutToken)
    const payment = await mercadoPagoRequest<MercadoPagoPayment>(
      `/v1/payments/${params.paymentId}`,
    )
    if (checkoutContext.reference !== payment.external_reference) {
      return NextResponse.json({ error: "El pago no corresponde a esta tienda" }, { status: 403 })
    }
    const { products } = validatePaymentIntegrity(payment)
    let secureLinks = new Map<string, string>()
    let emailStatus: string | undefined

    if (payment.status === "approved") {
      const fulfillment = await fulfillApprovedPayment(payment)
      secureLinks = new Map(
        deliveryLinks(fulfillment.order, fulfillment.deliveries).map((link) => [link.id, link.url]),
      )
      emailStatus = fulfillment.order.email_status || undefined
    }

    return NextResponse.json({
      status: payment.status,
      statusDetail: payment.status_detail,
      emailStatus,
      products: products.map((product) => ({
        id: product.id,
        name: product.name,
        downloadUrl: payment.status === "approved" ? secureLinks.get(product.id) || null : null,
      })),
    })
  } catch (error) {
    if (error instanceof PaymentValidationError) {
      return NextResponse.json({ error: "El pago no corresponde a esta tienda" }, { status: 403 })
    }
    return NextResponse.json({ error: "No pudimos verificar el pago" }, { status: 502 })
  }
}
