const MP_API = "https://api.mercadopago.com"

function accessToken() {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN
  if (!token) throw new Error("Falta configurar MERCADOPAGO_ACCESS_TOKEN")
  return token
}

export async function mercadoPagoRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${MP_API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken()}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  })

  if (!response.ok) {
    console.error("Mercado Pago API error", response.status, path.split("?")[0])
    throw new Error("Mercado Pago no pudo procesar la solicitud")
  }

  return response.json() as Promise<T>
}

export type MercadoPagoPayment = {
  id: number
  status: string
  status_detail?: string
  external_reference?: string
  transaction_amount: number
  currency_id: string
  payer?: { email?: string }
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")
}
