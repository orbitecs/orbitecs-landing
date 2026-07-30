import "server-only"
import type { DeliveryRecord, OrderRecord } from "./order-repository"
import { createDownloadToken } from "./download-token"
import { getStoreProduct } from "./store-products"
import { siteUrl } from "./mercadopago"

type EmailContent = { html: string; text: string }

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    }
    return entities[character]
  })
}

export function deliveryLinks(order: OrderRecord, deliveries: DeliveryRecord[]) {
  return deliveries.map((delivery) => {
    const product = getStoreProduct(delivery.product_id)
    if (!product) throw new Error("La entrega contiene un producto desconocido")
    const expiresAt = new Date(delivery.expires_at)
    const token = createDownloadToken({
      orderId: order.id,
      productId: product.id,
      expiresAt,
      nonce: delivery.id,
    })
    return {
      id: product.id,
      name: product.name,
      expiresAt,
      url: `${siteUrl()}/api/download?token=${encodeURIComponent(token)}`,
    }
  })
}

function emailContent(
  links: ReturnType<typeof deliveryLinks>,
  expirationLabel: string,
): EmailContent {
  const rows = links
    .map(
      (link) => `
        <tr>
          <td style="padding:20px 0;border-top:1px solid #e8e8ee;">
            <p style="margin:0 0 12px;font-size:15px;font-weight:700;color:#1a1a2e;">${escapeHtml(link.name)}</p>
            <a href="${escapeHtml(link.url)}" style="display:inline-block;padding:12px 18px;border-radius:8px;background:#3b4ee8;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;">Descargar toolkit</a>
          </td>
        </tr>`,
    )
    .join("")

  const textRows = links.map((link) => `${link.name}\n${link.url}`).join("\n\n")
  return {
    html: `<!doctype html>
<html lang="es">
  <body style="margin:0;background:#f7f7f5;font-family:Arial,sans-serif;color:#1a1a2e;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f7f7f5;padding:32px 16px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;padding:32px;">
          <tr><td>
            <p style="margin:0 0 24px;font-size:20px;font-weight:800;letter-spacing:.04em;">ORBITECS</p>
            <h1 style="margin:0 0 12px;font-size:28px;line-height:1.2;">Tu compra está lista</h1>
            <p style="margin:0 0 24px;color:#4a4a5e;line-height:1.6;">Gracias por comprar en Orbitecs. Usa los botones siguientes para descargar cada producto.</p>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rows}</table>
            <p style="margin:24px 0 0;color:#4a4a5e;font-size:13px;line-height:1.6;">Los enlaces vencen el ${escapeHtml(expirationLabel)}. Si necesitas ayuda, responde este correo o escribe a <a href="mailto:contacto@orbitecs.com" style="color:#3b4ee8;">contacto@orbitecs.com</a>.</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`,
    text: `Tu compra en Orbitecs está lista\n\n${textRows}\n\nLos enlaces vencen el ${expirationLabel}.\n\nSi necesitas ayuda, responde este correo o escribe a contacto@orbitecs.com.`,
  }
}

export async function sendDeliveryEmail(order: OrderRecord, deliveries: DeliveryRecord[]) {
  if (process.env.DELIVERY_DRY_RUN === "true") return { id: null, dryRun: true }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) throw new Error("Falta configurar Resend")

  const links = deliveryLinks(order, deliveries)
  const expiration = links.reduce(
    (earliest, link) => (link.expiresAt < earliest ? link.expiresAt : earliest),
    links[0]?.expiresAt || new Date(),
  )
  const expirationLabel = new Intl.DateTimeFormat("es-CL", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/Santiago",
  }).format(expiration)
  const content = emailContent(links, expirationLabel)
  const recipient = process.env.RESEND_TEST_RECIPIENT || order.payer_email

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `order-delivery/${order.id}/${deliveries[0]?.id || "empty"}`,
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      reply_to: "contacto@orbitecs.com",
      subject: "Tu compra en Orbitecs está lista",
      html: content.html,
      text: content.text,
    }),
  })

  if (!response.ok) {
    console.error("Resend request failed", response.status)
    throw new Error("No se pudo enviar el correo de entrega")
  }
  const result = (await response.json()) as { id?: string }
  if (!result.id) throw new Error("Resend no confirmó el envío")
  return { id: result.id, dryRun: false }
}
