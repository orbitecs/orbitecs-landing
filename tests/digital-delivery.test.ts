import assert from "node:assert/strict"
import test from "node:test"
import {
  createDownloadToken,
  verifyDownloadToken,
} from "../lib/download-token"
import {
  assertOrderAllowsProduct,
  PaymentValidationError,
  validateApprovedPayment,
} from "../lib/payment-validation"
import { fulfillWithDependencies } from "../lib/fulfillment-core"
import type { MercadoPagoPayment } from "../lib/mercadopago"

const SECRET = "test-secret-with-at-least-thirty-two-characters"
const PRODUCT_ID = "toolkit-ley-21719"

function approvedPayment(overrides: Partial<MercadoPagoPayment> = {}): MercadoPagoPayment {
  return {
    id: 123456789,
    status: "approved",
    external_reference: `cart|${PRODUCT_ID}|a0b1c2d3`,
    transaction_amount: 100000,
    currency_id: "CLP",
    payer: { email: "comprador@example.com" },
    ...overrides,
  }
}

test("acepta un token de descarga válido", () => {
  const expiresAt = new Date("2030-01-01T00:00:00.000Z")
  const token = createDownloadToken(
    { orderId: "order-1", productId: PRODUCT_ID, expiresAt, nonce: "nonce-1" },
    SECRET,
  )
  const result = verifyDownloadToken(token, {
    secret: SECRET,
    now: new Date("2029-12-31T00:00:00.000Z"),
  })
  assert.equal(result.orderId, "order-1")
  assert.equal(result.productId, PRODUCT_ID)
  assert.equal(result.nonce, "nonce-1")
})

test("rechaza una firma manipulada", () => {
  const token = createDownloadToken(
    {
      orderId: "order-1",
      productId: PRODUCT_ID,
      expiresAt: new Date("2030-01-01T00:00:00.000Z"),
      nonce: "nonce-1",
    },
    SECRET,
  )
  assert.throws(
    () => verifyDownloadToken(`${token.slice(0, -1)}x`, { secret: SECRET }),
    /Firma no válida/,
  )
})

test("rechaza un token vencido", () => {
  const token = createDownloadToken(
    {
      orderId: "order-1",
      productId: PRODUCT_ID,
      expiresAt: new Date("2029-01-01T00:00:00.000Z"),
      nonce: "nonce-1",
    },
    SECRET,
  )
  assert.throws(
    () => verifyDownloadToken(token, { secret: SECRET, now: new Date("2030-01-01T00:00:00.000Z") }),
    /Token vencido/,
  )
})

test("rechaza un producto que no pertenece a la orden", () => {
  assert.throws(
    () =>
      assertOrderAllowsProduct(
        { payment_status: "approved", product_ids: [PRODUCT_ID] },
        "toolkit-ran-20-10",
      ),
    /no pertenece/,
  )
})

test("rechaza un pago aprobado con monto incorrecto", () => {
  assert.throws(
    () => validateApprovedPayment(approvedPayment({ transaction_amount: 99999 })),
    (error: unknown) =>
      error instanceof PaymentValidationError && error.code === "invalid_amount",
  )
})

test("rechaza un pago pendiente para entrega", () => {
  assert.throws(
    () => validateApprovedPayment(approvedPayment({ status: "pending" })),
    (error: unknown) =>
      error instanceof PaymentValidationError && error.code === "not_approved",
  )
})

test("dos procesamientos del mismo pago envían un solo correo", async () => {
  let claimed = false
  let emailCount = 0
  const order = {
    id: "order-1",
    payment_id: "123456789",
    email_status: null,
  }
  const delivery = {
    id: "delivery-1",
    order_id: order.id,
    product_id: PRODUCT_ID,
    expires_at: "2030-01-01T00:00:00.000Z",
  }
  const repository = {
    async recordOrder() {
      return order
    },
    async ensureDeliveries() {
      return [delivery]
    },
    async claimEmail() {
      if (claimed) return false
      claimed = true
      return true
    },
    async markEmailSent() {},
    async markEmailDryRun() {},
    async markEmailFailed() {},
  }
  const sendEmail = async () => {
    emailCount += 1
    return { id: "email-1", dryRun: false }
  }

  await Promise.all([
    fulfillWithDependencies(approvedPayment(), { repository, sendEmail }),
    fulfillWithDependencies(approvedPayment(), { repository, sendEmail }),
  ])
  assert.equal(emailCount, 1)
})
