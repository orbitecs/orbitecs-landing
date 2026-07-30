import { createHmac, randomUUID, timingSafeEqual } from "crypto"

const TOKEN_VERSION = 1

type DownloadTokenPayload = {
  v: number
  o: string
  p: string
  e: number
  n: string
}

type CheckoutTokenPayload = {
  v: number
  r: string
  e: number
  n: string
}

function tokenSecret(explicitSecret?: string) {
  const secret = explicitSecret || process.env.DOWNLOAD_TOKEN_SECRET
  if (!secret || secret.length < 32) {
    throw new Error("DOWNLOAD_TOKEN_SECRET debe contener al menos 32 caracteres")
  }
  return secret
}

function signPayload(payload: object, explicitSecret?: string) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url")
  const signature = createHmac("sha256", tokenSecret(explicitSecret))
    .update(encoded)
    .digest("base64url")
  return `${encoded}.${signature}`
}

function verifyPayload(token: string, explicitSecret?: string): unknown {
  const [encoded, suppliedSignature, extra] = token.split(".")
  if (!encoded || !suppliedSignature || extra) throw new Error("Token no válido")

  const expectedSignature = createHmac("sha256", tokenSecret(explicitSecret))
    .update(encoded)
    .digest("base64url")
  const supplied = Buffer.from(suppliedSignature)
  const expected = Buffer.from(expectedSignature)

  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    throw new Error("Firma no válida")
  }

  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as unknown
  } catch {
    throw new Error("Token no válido")
  }
}

function isDownloadPayload(value: unknown): value is DownloadTokenPayload {
  if (!value || typeof value !== "object") return false
  const payload = value as Record<string, unknown>
  return (
    payload.v === TOKEN_VERSION &&
    typeof payload.o === "string" &&
    typeof payload.p === "string" &&
    typeof payload.e === "number" &&
    typeof payload.n === "string"
  )
}

function isCheckoutPayload(value: unknown): value is CheckoutTokenPayload {
  if (!value || typeof value !== "object") return false
  const payload = value as Record<string, unknown>
  return (
    payload.v === TOKEN_VERSION &&
    typeof payload.r === "string" &&
    typeof payload.e === "number" &&
    typeof payload.n === "string"
  )
}

export function downloadTokenTtlHours() {
  const configured = Number(process.env.DOWNLOAD_TOKEN_TTL_HOURS || "72")
  return Number.isFinite(configured) && configured > 0 ? configured : 72
}

export function createDownloadToken(
  input: { orderId: string; productId: string; expiresAt: Date; nonce: string },
  explicitSecret?: string,
) {
  return signPayload(
    {
      v: TOKEN_VERSION,
      o: input.orderId,
      p: input.productId,
      e: Math.floor(input.expiresAt.getTime() / 1000),
      n: input.nonce,
    } satisfies DownloadTokenPayload,
    explicitSecret,
  )
}

export function verifyDownloadToken(
  token: string,
  options: { secret?: string; now?: Date } = {},
) {
  const payload = verifyPayload(token, options.secret)
  if (!isDownloadPayload(payload)) throw new Error("Token no válido")
  const nowSeconds = Math.floor((options.now || new Date()).getTime() / 1000)
  if (payload.e <= nowSeconds) throw new Error("Token vencido")
  return {
    orderId: payload.o,
    productId: payload.p,
    expiresAt: new Date(payload.e * 1000),
    nonce: payload.n,
  }
}

export function createCheckoutToken(reference: string, explicitSecret?: string) {
  const expiresAt = Math.floor(Date.now() / 1000) + 24 * 60 * 60
  return signPayload(
    { v: TOKEN_VERSION, r: reference, e: expiresAt, n: randomUUID() } satisfies CheckoutTokenPayload,
    explicitSecret,
  )
}

export function verifyCheckoutToken(token: string, explicitSecret?: string) {
  const payload = verifyPayload(token, explicitSecret)
  if (!isCheckoutPayload(payload)) throw new Error("Contexto de pago no válido")
  if (payload.e <= Math.floor(Date.now() / 1000)) throw new Error("Contexto de pago vencido")
  return { reference: payload.r }
}
