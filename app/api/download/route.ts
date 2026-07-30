import { NextResponse } from "next/server"
import { getStoreProduct } from "@/lib/store-products"
import { verifyDownloadToken } from "@/lib/download-token"
import { getAuthorizedDelivery } from "@/lib/order-repository"
import { assertOrderAllowsProduct } from "@/lib/payment-validation"
import { supabaseAdmin } from "@/lib/supabase-admin"

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token")
  if (!token) {
    return NextResponse.json({ error: "Enlace de descarga no válido" }, { status: 400 })
  }

  try {
    const payload = verifyDownloadToken(token)
    const authorization = await getAuthorizedDelivery(payload.nonce)
    if (!authorization) throw new Error("Entrega no encontrada")
    const { delivery, order } = authorization
    if (
      delivery.order_id !== payload.orderId ||
      delivery.product_id !== payload.productId ||
      Math.floor(new Date(delivery.expires_at).getTime() / 1000) !==
        Math.floor(payload.expiresAt.getTime() / 1000) ||
      new Date(delivery.expires_at) <= new Date()
    ) throw new Error("Entrega no válida")
    assertOrderAllowsProduct(order, payload.productId)

    const product = getStoreProduct(payload.productId)
    if (!product) throw new Error("Producto no válido")
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || "digital-products"
    const { data: signedFile, error: signedFileError } = await supabaseAdmin()
      .storage
      .from(bucket)
      .createSignedUrl(product.storagePath, 60, {
        download: `${product.id}.zip`,
      })
    if (signedFileError || !signedFile?.signedUrl) {
      return NextResponse.json(
        { error: "El archivo aún no está disponible. Escríbenos a contacto@orbitecs.com." },
        { status: 503 },
      )
    }

    return NextResponse.redirect(signedFile.signedUrl)
  } catch {
    return NextResponse.json(
      { error: "Este enlace no es válido o ya venció. Escríbenos a contacto@orbitecs.com para renovarlo." },
      { status: 403 },
    )
  }
}
