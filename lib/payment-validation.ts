import { getStoreProduct, type StoreProduct } from "./store-products"
import { productIdsFromReference } from "./cart-order"
import type { MercadoPagoPayment } from "./mercadopago"

export type PaymentValidationCode =
  | "not_approved"
  | "invalid_currency"
  | "invalid_products"
  | "invalid_amount"
  | "invalid_email"

export class PaymentValidationError extends Error {
  constructor(public readonly code: PaymentValidationCode, message: string) {
    super(message)
    this.name = "PaymentValidationError"
  }
}

export type ValidatedPayment = {
  paymentId: string
  externalReference: string
  payerEmail: string
  products: StoreProduct[]
  productIds: string[]
  amount: number
  currency: "CLP"
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254
}

export function validatePaymentIntegrity(payment: MercadoPagoPayment) {
  const productIds = productIdsFromReference(payment.external_reference)
  const products = productIds
    .map((productId) => getStoreProduct(productId))
    .filter((product): product is StoreProduct => Boolean(product))

  if (!products.length || products.length !== productIds.length) {
    throw new PaymentValidationError("invalid_products", "El pago no contiene productos válidos")
  }
  if (payment.currency_id !== "CLP") {
    throw new PaymentValidationError("invalid_currency", "La moneda del pago no es válida")
  }

  const expectedAmount = products.reduce((total, product) => total + product.price, 0)
  if (!Number.isInteger(payment.transaction_amount) || payment.transaction_amount !== expectedAmount) {
    throw new PaymentValidationError("invalid_amount", "El monto del pago no coincide")
  }

  return { products, productIds, expectedAmount }
}

export function validateApprovedPayment(payment: MercadoPagoPayment): ValidatedPayment {
  const { products, productIds, expectedAmount } = validatePaymentIntegrity(payment)
  if (payment.status !== "approved") {
    throw new PaymentValidationError("not_approved", "El pago todavía no está aprobado")
  }

  const payerEmail = payment.payer?.email?.trim().toLowerCase() || ""
  if (!validEmail(payerEmail)) {
    throw new PaymentValidationError("invalid_email", "El pago no contiene un correo válido")
  }

  return {
    paymentId: String(payment.id),
    externalReference: payment.external_reference || "",
    payerEmail,
    products,
    productIds,
    amount: expectedAmount,
    currency: "CLP",
  }
}

export function assertOrderAllowsProduct(
  order: { payment_status: string; product_ids: unknown },
  productId: string,
) {
  if (
    order.payment_status !== "approved" ||
    !Array.isArray(order.product_ids) ||
    !order.product_ids.includes(productId)
  ) {
    throw new Error("El producto no pertenece a una orden aprobada")
  }
}
