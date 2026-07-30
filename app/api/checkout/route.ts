import { NextResponse } from "next/server"
import { getStoreProduct, type StoreProduct } from "@/lib/store-products"
import { createOrderReference, normalizeProductIds } from "@/lib/cart-order"
import { mercadoPagoRequest, siteUrl } from "@/lib/mercadopago"
import { createCheckoutToken } from "@/lib/download-token"

type PreferenceResponse = { id: string; init_point: string; sandbox_init_point: string }

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { productId?: string; productIds?: unknown }
    const productIds = normalizeProductIds(
      body.productIds || (body.productId ? [body.productId] : []),
    )
    const products = productIds
      .map((productId) => getStoreProduct(productId))
      .filter((product): product is StoreProduct => Boolean(product))

    if (!products.length || products.length > 7) {
      return NextResponse.json({ error: "El carrito no contiene productos válidos" }, { status: 400 })
    }

    const baseUrl = siteUrl()
    const reference = createOrderReference(productIds)
    const checkoutToken = createCheckoutToken(reference)
    const resultUrl = `${baseUrl}/tienda/resultado?checkout_token=${encodeURIComponent(checkoutToken)}`
    const preference = await mercadoPagoRequest<PreferenceResponse>("/checkout/preferences", {
      method: "POST",
      headers: { "X-Idempotency-Key": crypto.randomUUID() },
      body: JSON.stringify({
        items: products.map((product) => ({
            id: product.id,
            title: product.name,
            description: product.description,
            quantity: 1,
            currency_id: "CLP",
            unit_price: product.price,
          })),
        external_reference: reference,
        back_urls: {
          success: resultUrl,
          pending: resultUrl,
          failure: resultUrl,
        },
        auto_return: "approved",
        notification_url: `${baseUrl}/api/mercadopago/webhook`,
        statement_descriptor: "ORBITEECS",
      }),
    })

    const checkoutUrl =
      process.env.MERCADOPAGO_USE_SANDBOX === "true"
        ? preference.sandbox_init_point
        : preference.init_point

    return NextResponse.json({ checkoutUrl })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "No pudimos iniciar el pago. Intenta nuevamente." },
      { status: 500 },
    )
  }
}
